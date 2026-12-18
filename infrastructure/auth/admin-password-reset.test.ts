import { describe, it, expect, vi, beforeEach } from "vitest";
import bcrypt from "bcryptjs";
import { AdminAuthService } from "./admin-auth.service";

const ADMIN_HASH = bcrypt.hashSync("old-password-1", 4);

vi.mock("@/infrastructure/config/env", () => ({
  env: () => ({
    ADMIN_EMAIL: "admin@test.com",
    ADMIN_PASSWORD_HASH: ADMIN_HASH,
    MANAGER_EMAIL: "manager@test.com",
    MANAGER_PASSWORD: "manager-plain",
    AUTH_SECRET: "test-auth-secret-min-32-chars-long!",
    NEXT_PUBLIC_SITE_URL: "https://www.prahaluxe.com",
  }),
}));

const stored = new Map<string, string>();
vi.mock("./admin-credentials-store", () => ({
  adminCredentialsStore: {
    getHash: async (email: string) => stored.get(email.toLowerCase()) ?? null,
    setHash: async (email: string, hash: string) => {
      stored.set(email.toLowerCase(), hash);
    },
  },
}));

const sendEmail = vi.fn(async (...args: string[]) => void args);
vi.mock("@/infrastructure/email/admin-reset-mailer", () => ({
  sendAdminPasswordResetEmail: (to: string, url: string) => sendEmail(to, url),
}));

vi.mock("next/headers", () => ({ cookies: vi.fn() }));

beforeEach(() => {
  stored.clear();
  sendEmail.mockClear();
});

describe("admin password reset", () => {
  it("accepts a fresh token and rejects it once the password has changed", async () => {
    const token = await AdminAuthService.createResetToken("admin@test.com");
    expect(await AdminAuthService.verifyResetToken(token)).toBe("admin@test.com");

    await AdminAuthService.setPassword("admin@test.com", "brand-new-password");
    expect(await AdminAuthService.verifyResetToken(token)).toBeNull();
  });

  it("replaces the old password with the new one", async () => {
    await AdminAuthService.setPassword("admin@test.com", "brand-new-password");
    expect(await AdminAuthService.verifyCredentials("admin@test.com", "old-password-1")).toBeNull();
    const user = await AdminAuthService.verifyCredentials("admin@test.com", "brand-new-password");
    expect(user?.role).toBe("admin");
  });

  it("works for the manager account too", async () => {
    await AdminAuthService.setPassword("manager@test.com", "manager-new-pass");
    expect(await AdminAuthService.verifyCredentials("manager@test.com", "manager-plain")).toBeNull();
    const user = await AdminAuthService.verifyCredentials("manager@test.com", "manager-new-pass");
    expect(user?.hideZohoBooks).toBe(true);
  });

  it("rejects tampered tokens and session tokens", async () => {
    const token = await AdminAuthService.createResetToken("admin@test.com");
    expect(await AdminAuthService.verifyResetToken(token + "x")).toBeNull();
    const session = await AdminAuthService.createSessionToken("admin@test.com");
    expect(await AdminAuthService.verifyResetToken(session)).toBeNull();
  });

  it("rejects unknown accounts", async () => {
    await expect(AdminAuthService.setPassword("nobody@test.com", "whatever-long-1")).rejects.toThrow();
  });

  it("emails a link only for known accounts, and throttles repeats", async () => {
    await AdminAuthService.requestPasswordReset("stranger@test.com", "evil.example");
    expect(sendEmail).not.toHaveBeenCalled();

    await AdminAuthService.requestPasswordReset("Admin@Test.com", "evil.example");
    expect(sendEmail).toHaveBeenCalledTimes(1);
    const [to, url] = sendEmail.mock.calls[0] as unknown as [string, string];
    expect(to).toBe("admin@test.com");
    expect(url).toContain("/admin/reset-password?token=");
    expect(url).not.toContain("evil.example");

    await AdminAuthService.requestPasswordReset("admin@test.com", null);
    expect(sendEmail).toHaveBeenCalledTimes(1);
  });
});
