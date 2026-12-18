import "server-only";
import { createHmac } from "node:crypto";
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { env } from "@/infrastructure/config/env";
import { UnauthorizedError } from "@/core/domain/errors/domain-errors";
import { sendAdminPasswordResetEmail } from "@/infrastructure/email/admin-reset-mailer";
import { adminCredentialsStore } from "./admin-credentials-store";

const COOKIE_NAME = "admin_session";
const SESSION_DURATION_SECONDS = 7 * 24 * 60 * 60; // 7 days
const RESET_PURPOSE = "admin-password-reset";
const RESET_DURATION_SECONDS = 30 * 60; // 30 minutes
const RESET_THROTTLE_MS = 60_000;
// Best-effort throttle: one reset email per address per minute (per server instance).
const lastResetRequestAt = new Map<string, number>();

export interface AdminUser {
  email: string;
  role: "admin" | "manager";
  hideZohoBooks: boolean;
}

export interface AdminSessionPayload {
  email: string;
  role: "admin" | "manager";
  hideZohoBooks: boolean;
}

function getJwtSecret(): Uint8Array {
  const config = env();
  const secret = config.AUTH_SECRET || "nivi-dev-auth-secret-min-32-chars-long!";
  return new TextEncoder().encode(secret);
}

export class AdminAuthService {
  /**
   * Verify provided email & password against configured admin / manager credentials.
   */
  static async verifyCredentials(email: string, password: string): Promise<AdminUser | null> {
    const config = env();
    const cleanEmail = email.trim().toLowerCase();

    // 0. Password changed through "Forgot password" — it replaces the env password
    const account = this.resolveAccount(cleanEmail);
    if (account) {
      const overrideHash = await adminCredentialsStore.getHash(cleanEmail);
      if (overrideHash) {
        return (await bcrypt.compare(password, overrideHash)) ? account : null;
      }
    }

    // 1. Primary Admin (Super Admin - full access including Zoho Books)
    const adminEmail = (config.ADMIN_EMAIL || "admin@nivi.in").toLowerCase();
    if (cleanEmail === adminEmail) {
      const adminHash = config.ADMIN_PASSWORD_HASH;
      const adminPlain = config.ADMIN_PASSWORD;

      let isPasswordValid = false;
      if (adminHash) {
        isPasswordValid = await bcrypt.compare(password, adminHash);
      } else if (adminPlain) {
        isPasswordValid = password === adminPlain;
      } else if (process.env.NODE_ENV !== "production" && password === "admin123") {
        isPasswordValid = true;
      }

      if (isPasswordValid) {
        return {
          email: adminEmail,
          role: "admin",
          hideZohoBooks: false,
        };
      }
      return null;
    }

    // 2. Saree & Catalog Manager (Restricted Admin - Zoho Books navigation hidden)
    const managerEmail = config.MANAGER_EMAIL?.trim().toLowerCase();
    if (managerEmail && cleanEmail === managerEmail) {
      const managerHash = config.MANAGER_PASSWORD_HASH;
      const managerPlain = config.MANAGER_PASSWORD;

      let isPasswordValid = false;
      if (managerHash) {
        isPasswordValid = await bcrypt.compare(password, managerHash);
      } else if (managerPlain) {
        isPasswordValid = password === managerPlain;
      } else if (process.env.NODE_ENV !== "production" && password === "manager123") {
        isPasswordValid = true;
      }

      if (isPasswordValid) {
        return {
          email: managerEmail,
          role: "manager",
          hideZohoBooks: true,
        };
      }
      return null;
    }

    return null;
  }


  /** Maps a known admin/manager email to its account, or null for unknown emails. */
  static resolveAccount(email: string): AdminUser | null {
    const config = env();
    const clean = email.trim().toLowerCase();
    const adminEmail = (config.ADMIN_EMAIL || "admin@nivi.in").toLowerCase();
    if (clean === adminEmail) return { email: adminEmail, role: "admin", hideZohoBooks: false };
    const managerEmail = config.MANAGER_EMAIL?.trim().toLowerCase();
    if (managerEmail && clean === managerEmail) {
      return { email: managerEmail, role: "manager", hideZohoBooks: true };
    }
    return null;
  }

  private static resetSecret(): string {
    const secret = env().AUTH_SECRET;
    if (!secret && process.env.NODE_ENV === "production") {
      throw new Error("AUTH_SECRET must be set to use password reset.");
    }
    return secret || "nivi-dev-auth-secret-min-32-chars-long!";
  }

  /** Changes whenever the password changes, which makes a reset link single-use. */
  private static async credentialFingerprint(email: string): Promise<string> {
    const config = env();
    const clean = email.trim().toLowerCase();
    const isAdmin = clean === (config.ADMIN_EMAIL || "admin@nivi.in").toLowerCase();
    const current =
      (await adminCredentialsStore.getHash(clean)) ||
      (isAdmin
        ? config.ADMIN_PASSWORD_HASH || config.ADMIN_PASSWORD
        : config.MANAGER_PASSWORD_HASH || config.MANAGER_PASSWORD) ||
      "";
    return createHmac("sha256", this.resetSecret()).update(current).digest("hex").slice(0, 24);
  }

  /** Signed, 30-minute, single-use token for the emailed reset link. */
  static async createResetToken(email: string): Promise<string> {
    const clean = email.trim().toLowerCase();
    const fp = await this.credentialFingerprint(clean);
    return new SignJWT({ email: clean, purpose: RESET_PURPOSE, fp })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime(`${RESET_DURATION_SECONDS}s`)
      .sign(new TextEncoder().encode(this.resetSecret()));
  }

  /**
   * Where the emailed link points. Never built from the request's Host header, so a forged
   * Host can't send admins to another site. In production it is always admin.<site domain>.
   */
  private static adminBaseUrl(requestHost: string | null): string {
    const site = new URL(env().NEXT_PUBLIC_SITE_URL);
    if (process.env.NODE_ENV === "production") {
      return `https://admin.${site.host.replace(/^(www|admin)\./, "")}`;
    }
    const host = requestHost || site.host;
    return /^(admin\.)?localhost(:\d+)?$/.test(host) ? `http://${host}` : site.origin;
  }

  /**
   * Emails a reset link when the address belongs to an admin/manager. Does nothing for other
   * addresses, so callers can show the same message either way.
   */
  static async requestPasswordReset(email: string, requestHost: string | null): Promise<void> {
    const clean = email.trim().toLowerCase();
    if (!this.resolveAccount(clean)) return;
    if (Date.now() - (lastResetRequestAt.get(clean) ?? 0) < RESET_THROTTLE_MS) return;
    lastResetRequestAt.set(clean, Date.now());

    const token = await this.createResetToken(clean);
    const url = `${this.adminBaseUrl(requestHost)}/admin/reset-password?token=${encodeURIComponent(token)}`;
    await sendAdminPasswordResetEmail(clean, url);
  }

  /** Returns the account email if the token is valid, unexpired and not yet used. */
  static async verifyResetToken(token: string): Promise<string | null> {
    try {
      const { payload } = await jwtVerify(token, new TextEncoder().encode(this.resetSecret()));
      if (payload.purpose !== RESET_PURPOSE || typeof payload.email !== "string") return null;
      if (!this.resolveAccount(payload.email)) return null;
      if (payload.fp !== (await this.credentialFingerprint(payload.email))) return null;
      return payload.email;
    } catch {
      return null;
    }
  }

  /** Saves a new password (bcrypt hash) for an admin/manager account. */
  static async setPassword(email: string, newPassword: string): Promise<void> {
    if (!this.resolveAccount(email)) throw new UnauthorizedError("Unknown account");
    await adminCredentialsStore.setHash(email, await bcrypt.hash(newPassword, 12));
  }

  /**
   * Sign a JWT session token.
   */
  static async createSessionToken(
    email: string,
    role: "admin" | "manager" = "admin",
    hideZohoBooks = false,
  ): Promise<string> {
    const secret = getJwtSecret();
    return new SignJWT({ email, role, hideZohoBooks })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
      .sign(secret);
  }

  /**
   * Verify and decode a JWT session token.
   */
  static async verifySessionToken(token: string): Promise<AdminSessionPayload | null> {
    try {
      const secret = getJwtSecret();
      const { payload } = await jwtVerify(token, secret);
      if (
        (payload.role !== "admin" && payload.role !== "manager") ||
        typeof payload.email !== "string"
      ) {
        return null;
      }
      return {
        email: payload.email,
        role: payload.role as "admin" | "manager",
        hideZohoBooks: Boolean(payload.hideZohoBooks),
      };
    } catch {
      return null;
    }
  }

  /**
   * Set HTTP-only admin session cookie.
   */
  static async setSessionCookie(token: string): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_DURATION_SECONDS,
    });
  }

  /**
   * Clear admin session cookie.
   */
  static async clearSessionCookie(): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.delete(COOKIE_NAME);
  }

  /**
   * Read current session payload from request cookies.
   */
  static async getCurrentSession(): Promise<AdminSessionPayload | null> {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) return null;
    return this.verifySessionToken(token);
  }

  /**
   * Server Action & Route guard. Throws UnauthorizedError if not logged in.
   */
  static async requireAdmin(): Promise<AdminSessionPayload> {
    const session = await this.getCurrentSession();
    if (!session) {
      throw new UnauthorizedError("Admin session required or expired");
    }
    return session;
  }
}
