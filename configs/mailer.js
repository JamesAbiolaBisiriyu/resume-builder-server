// File Purpose: Email sending config — sends verification emails via the Brevo API.
// Render's free tier blocks outbound SMTP, so we use Brevo's HTTPS API (port 443).
// Requires BREVO_API_KEY and MAIL_FROM (a sender verified in Brevo).

const BREVO_API_KEY = process.env.BREVO_API_KEY;
const MAIL_FROM = process.env.MAIL_FROM;

// Accepts either "Name <email@x.com>" or "email@x.com"
const parseFrom = (value = "") => {
  const match = value.match(/^\s*(.*?)\s*<([^>]+)>\s*$/);
  if (match) return { name: match[1] || "Resume Builder", email: match[2] };
  return { name: "Resume Builder", email: value.trim() };
};

const sender = parseFrom(MAIL_FROM);

if (!BREVO_API_KEY || !sender.email) {
  console.error("❌ Mailer config error: BREVO_API_KEY and MAIL_FROM must both be set");
} else {
  console.log("✅ Mailer is ready to send messages (Brevo)");
}

const escapeHtml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/**
 * Send account verification email
 * @param {string} toEmail - Recipient email
 * @param {string} name - Recipient name
 * @param {string} token - Verification token
 */
export const sendVerificationEmail = async (toEmail, name, token) => {
  const clientUrl = (process.env.CLIENT_URL || "http://localhost:5173").replace(/\/$/, "");
  const verifyUrl = `${clientUrl}/verify-email?token=${token}`;
  const safeName = escapeHtml(name);

  const html = `
    <!DOCTYPE html>
    <html>
      <body style="font-family: Arial, sans-serif; background: #f9fafb; margin: 0; padding: 0;">
        <div style="max-width: 520px; margin: 40px auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,0.07);">
          <div style="background: #22c55e; padding: 32px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">Resume Builder</h1>
          </div>
          <div style="padding: 40px 36px;">
            <h2 style="color: #111827; margin-top: 0;">Hello, ${safeName}! 👋</h2>
            <p style="color: #6b7280; line-height: 1.6;">
              Thanks for signing up. Please verify your email address to activate your account and start building professional resumes.
            </p>
            <div style="text-align: center; margin: 36px 0;">
              <a href="${verifyUrl}"
                 style="background: #22c55e; color: white; padding: 14px 36px; border-radius: 100px; text-decoration: none; font-size: 16px; font-weight: 600; display: inline-block;">
                Verify My Account
              </a>
            </div>
            <p style="color: #9ca3af; font-size: 13px; line-height: 1.6;">
              This link expires in <strong>24 hours</strong>. If you didn't create this account, you can safely ignore this email.
            </p>
            <hr style="border: none; border-top: 1px solid #f3f4f6; margin: 24px 0;" />
            <p style="color: #d1d5db; font-size: 12px; text-align: center;">
              Or paste this link in your browser:<br/>
              <span style="color: #6b7280; word-break: break-all;">${verifyUrl}</span>
            </p>
          </div>
        </div>
      </body>
    </html>
  `;

  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": BREVO_API_KEY,
      "Content-Type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({
      sender,
      to: [{ email: toEmail, name }],
      subject: "Verify your Resume Builder account",
      htmlContent: html,
    }),
    signal: AbortSignal.timeout(15000),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    // Surface a clear error so registerUser's catch can roll back the user
    throw new Error(data.message || `Brevo failed to send email (${res.status})`);
  }

  return data;
};