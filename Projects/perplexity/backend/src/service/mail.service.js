import nodemailer from "nodemailer";
import { Resend } from "resend";

let gmailTransporter = null;

function getGmailTransporter() {
  if (!gmailTransporter) {
    const {
      GOOGLE_USER,
      GOOGLE_CLIENT_ID,
      GOOGLE_CLIENT_SECRET,
      GOOGLE_REFRESH_TOKEN,
    } = process.env;

    if (
      GOOGLE_USER &&
      GOOGLE_CLIENT_ID &&
      GOOGLE_CLIENT_SECRET &&
      GOOGLE_REFRESH_TOKEN
    ) {
      gmailTransporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          type: "OAuth2",
          user: GOOGLE_USER,
          clientId: GOOGLE_CLIENT_ID,
          clientSecret: GOOGLE_CLIENT_SECRET,
          refreshToken: GOOGLE_REFRESH_TOKEN,
        },
      });
    }
  }
  return gmailTransporter;
}

let resendClient = null;
function getResendClient() {
  if (!resendClient && process.env.RESEND_API_KEY) {
    resendClient = new Resend(process.env.RESEND_API_KEY);
  }
  return resendClient;
}

export async function sendEmail({ to, subject, html, text = "" }) {
  if (!to) throw new Error("Email recipient (to) is required");
  if (!subject) throw new Error("Email subject is required");
  if (!html && !text) throw new Error("Email body (html or text) is required");

  console.log("📧 Sending email to:", to);

  // 1. Primary: Try Gmail OAuth2 via Nodemailer (delivers to ANY recipient)
  const transporter = getGmailTransporter();
  if (transporter) {
    try {
      const fromAddress = `"Perplexity AI" <${process.env.GOOGLE_USER}>`;
      const info = await transporter.sendMail({
        from: fromAddress,
        to,
        subject,
        html: html || undefined,
        text: text || undefined,
      });
      console.log("✅ Email sent via Gmail OAuth2. Message ID:", info.messageId);
      return { id: info.messageId, provider: "gmail" };
    } catch (gmailErr) {
      console.warn("⚠️ Gmail OAuth2 send failed, attempting fallback:", gmailErr.message);
    }
  }

  // 2. Fallback: Try Resend if configured
  const resend = getResendClient();
  if (resend) {
    try {
      const from = process.env.RESEND_FROM || "Perplexity <onboarding@resend.dev>";
      const { data, error } = await resend.emails.send({
        from,
        to,
        subject,
        html: html || "",
        text: text || "",
      });

      if (error) {
        throw new Error(error.message);
      }

      console.log("✅ Email sent via Resend. ID:", data.id);
      return { id: data.id, provider: "resend" };
    } catch (resendErr) {
      console.error("❌ Resend send failed:", resendErr.message);
      throw resendErr;
    }
  }

  throw new Error("No email service configured. Please provide Google OAuth2 or Resend credentials in .env");
}