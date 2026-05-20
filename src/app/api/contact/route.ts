import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const toEmail = process.env.CONTACT_TO_EMAIL || "info@sailendrams.com.np";
const fromEmail = process.env.CONTACT_FROM_EMAIL || "Sailendra Rams Website <info@sailendrams.com.np>";
const formSubmitEndpoint = process.env.FORMSUBMIT_ENDPOINT || `https://formsubmit.co/ajax/${toEmail}`;
const smtpHost = process.env.SMTP_HOST || "";
const smtpPort = Number(process.env.SMTP_PORT || "465");
const smtpSecure = String(process.env.SMTP_SECURE || "true").toLowerCase() !== "false";
const smtpUser = process.env.SMTP_USER || "";
const smtpPass = process.env.SMTP_PASS || "";

type ContactPayload = {
  name?: string;
  businessName?: string;
  phone?: string;
  budget?: string;
  businessType?: string;
  message?: string;
};

export async function POST(request: Request) {
  const payload = (await request.json()) as ContactPayload;
  const requiredFields: Array<keyof ContactPayload> = ["name", "businessName", "phone", "budget", "businessType"];
  const missingFields = requiredFields.filter((field) => !String(payload[field] || "").trim());

  if (missingFields.length) {
    return NextResponse.json({ message: "Please fill all required fields." }, { status: 400 });
  }

  const smtpResult = await sendWithSmtp(payload);
  if (smtpResult.ok) {
    return NextResponse.json({ message: "Lead request sent." });
  }

  if (process.env.RESEND_API_KEY) {
    const resendResult = await sendWithResend(payload);
    if (resendResult.ok) {
      return NextResponse.json({ message: "Lead request sent." });
    }
  }

  const formSubmitResult = await sendWithFormSubmit(payload);
  if (formSubmitResult.ok) {
    return NextResponse.json({
      message:
        "Lead request sent. If this is your first submission, please confirm the activation email in your inbox.",
    });
  }

  return NextResponse.json(
    {
      message: smtpResult.message || "Email could not be sent right now. Please contact us directly on WhatsApp.",
    },
    { status: 502 },
  );
}

async function sendWithSmtp(payload: ContactPayload) {
  const missing: string[] = [];
  if (!smtpHost) missing.push("SMTP_HOST");
  if (!smtpUser) missing.push("SMTP_USER");
  if (!smtpPass) missing.push("SMTP_PASS");

  if (missing.length) {
    return {
      ok: false,
      message: `Email service not fully configured. Missing: ${missing.join(", ")} in .env.local.`,
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      subject: `New Meta Ads Lead Request from ${payload.name}`,
      html: buildEmailHtml(payload),
      text: buildEmailText(payload),
      replyTo: smtpUser,
    });

    return { ok: true };
  } catch {
    return { ok: false, message: "SMTP authentication failed. Please verify SMTP_USER and SMTP_PASS." };
  }
}

async function sendWithResend(payload: ContactPayload) {
  if (!process.env.RESEND_API_KEY) {
    return { ok: false };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: `New Meta Ads Lead Request from ${payload.name}`,
        html: buildEmailHtml(payload),
        text: buildEmailText(payload),
      }),
    });

    return { ok: response.ok };
  } catch {
    return { ok: false };
  }
}

async function sendWithFormSubmit(payload: ContactPayload) {
  try {
    const response = await fetch(formSubmitEndpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: payload.name,
        businessName: payload.businessName,
        phone: payload.phone,
        budget: payload.budget,
        businessType: payload.businessType,
        message: payload.message || "",
        _subject: `New Meta Ads Lead Request from ${payload.name}`,
        _template: "table",
        _captcha: "false",
      }),
    });

    if (!response.ok) {
      return { ok: false };
    }

    const result = (await response.json().catch(() => null)) as
      | { success?: boolean; message?: string }
      | null;

    if (result && result.success === false) {
      return { ok: false };
    }

    return { ok: true };
  } catch {
    return { ok: false };
  }
}

function buildEmailHtml(payload: ContactPayload) {
  const rows = [
    ["Name", payload.name],
    ["Business Name", payload.businessName],
    ["Phone Number", payload.phone],
    ["Monthly Marketing Budget", payload.budget],
    ["Business Type", payload.businessType],
    ["Message", payload.message || "No message provided"],
  ];

  return `
    <div style="font-family: Arial, sans-serif; color: #0f172a;">
      <h2>New Meta Ads Lead Request</h2>
      <table cellpadding="8" cellspacing="0" style="border-collapse: collapse; width: 100%; max-width: 640px;">
        ${rows
          .map(
            ([label, value]) => `
              <tr>
                <td style="border: 1px solid #e2e8f0; font-weight: 700; width: 210px;">${escapeHtml(label)}</td>
                <td style="border: 1px solid #e2e8f0;">${escapeHtml(value)}</td>
              </tr>
            `,
          )
          .join("")}
      </table>
    </div>
  `;
}

function buildEmailText(payload: ContactPayload) {
  return [
    "New Meta Ads Lead Request",
    `Name: ${payload.name}`,
    `Business Name: ${payload.businessName}`,
    `Phone Number: ${payload.phone}`,
    `Monthly Marketing Budget: ${payload.budget}`,
    `Business Type: ${payload.businessType}`,
    `Message: ${payload.message || "No message provided"}`,
  ].join("\n");
}

function escapeHtml(value: unknown) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
