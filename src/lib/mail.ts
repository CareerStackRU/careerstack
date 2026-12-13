import "server-only";

import nodemailer from "nodemailer";

/**
 * Product email sends from max@careerstack.us through Google
 * Workspace SMTP (founder decision, Dec 13, 2026: no extra mailbox).
 * The app password lives only in a server env var; Max generates it
 * in his Google account and enters it in the host's env settings.
 * Until SMTP is configured, codes are written to the server log in
 * development only. In production an unconfigured sender is an error,
 * never a silent success.
 */
export async function sendTwofaCode(email: string, code: string) {
  const user = process.env.CS_SMTP_USER ?? "max@careerstack.us";
  const pass = process.env.CS_SMTP_APP_PASSWORD ?? "";

  if (!pass) {
    if (process.env.NODE_ENV !== "production") {
      console.log(`[dev mail] 2FA code for ${email}: ${code}`);
      return;
    }
    throw new Error("Email sending is not configured on the server.");
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `CareerStack <${user}>`,
    to: email,
    subject: "Your CareerStack sign-in code",
    text: [
      `Your CareerStack sign-in code is ${code}.`,
      "",
      "It expires in 10 minutes and can only be used once.",
      "If you did not try to sign in, ignore this email and consider changing your password.",
      "",
      "CareerStack | Learn. Build. Prove.",
    ].join("\n"),
  });
}
