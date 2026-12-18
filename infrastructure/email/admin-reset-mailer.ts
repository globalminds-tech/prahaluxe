import "server-only";
import nodemailer from "nodemailer";
import { Resend } from "resend";
import { env } from "@/infrastructure/config/env";

/** Sends the admin password reset link by SMTP (preferred) or Resend. */
export async function sendAdminPasswordResetEmail(to: string, resetUrl: string): Promise<void> {
  const config = env();
  const from =
    config.MAIL_FROM || `"Praha Luxe" <${config.MAIL_USERNAME || "namaste@prahaluxe.com"}>`;
  const subject = "Reset your Praha Luxe admin password";
  const text = `Use this link to set a new admin password (valid for 30 minutes):\n\n${resetUrl}\n\nIf you did not request this, you can ignore this email.`;
  const html = `
    <div style="font-family: Georgia, serif; color:#1C1712; max-width:560px; margin:0 auto; padding:24px;">
      <div style="text-align:center; margin-bottom:20px;">
        <h1 style="margin:0; font-size:26px; letter-spacing:0.12em; color:#1C1712;">PRAHA LUXE</h1>
        <p style="margin:4px 0 0; font-size:12px; letter-spacing:0.2em; text-transform:uppercase; color:#9E7D45;">Admin Console</p>
      </div>
      <div style="background:#FFFDF8; border:1px solid #D5CCBB; border-radius:12px; padding:24px;">
        <h2 style="margin-top:0; font-size:20px;">Reset your password</h2>
        <p style="font-size:14px; line-height:1.6; color:#6B5A4A;">
          We received a request to reset the admin password. This link is valid for 30 minutes and can be used once.
        </p>
        <p style="text-align:center; margin:24px 0;">
          <a href="${resetUrl}" style="background:#C6A778; color:#1C1712; text-decoration:none; font-family:Arial,sans-serif; font-weight:bold; font-size:14px; padding:12px 28px; border-radius:999px; display:inline-block;">Set new password</a>
        </p>
        <p style="font-size:12px; color:#6B5A4A; word-break:break-all;">Or paste this link into your browser:<br />${resetUrl}</p>
        <p style="font-size:12px; color:#6B5A4A;">If you did not request this, you can safely ignore this email.</p>
      </div>
    </div>`;

  if (config.MAIL_SERVER || config.MAIL_USERNAME) {
    const port = config.MAIL_PORT || 465;
    const transporter = nodemailer.createTransport({
      host: config.MAIL_SERVER || "smtp.gmail.com",
      port,
      secure: port === 465 || config.MAIL_USE_TLS?.toLowerCase() === "true",
      auth: { user: config.MAIL_USERNAME, pass: config.MAIL_PASSWORD },
    });
    await transporter.sendMail({ from, to, subject, text, html });
    return;
  }

  if (!config.RESEND_API_KEY) {
    throw new Error("No email provider configured (set MAIL_* or RESEND_API_KEY).");
  }
  const { error } = await new Resend(config.RESEND_API_KEY).emails.send({
    from,
    to,
    subject,
    text,
    html,
  });
  if (error) throw new Error(error.message);
}
