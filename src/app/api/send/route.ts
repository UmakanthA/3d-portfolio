import { EmailTemplate } from "@/components/email-template";
import { Resend } from "resend";
import { z } from "zod";

// Created on first use so the site still builds when RESEND_API_KEY isn't set.
let resend: Resend | null = null;
// Messages go to CONTACT_EMAIL, a server-only env var, so no address ships in the site.
function getResend(): Resend | null {
  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_EMAIL) return null;
  resend ??= new Resend(process.env.RESEND_API_KEY);
  return resend;
}

const rateLimit = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimit.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimit.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT_MAX;
}

const Email = z.object({
  fullName: z.string().trim().min(2, "Full name is invalid!").max(100, "Name is too long!"),
  email: z.string().trim().max(254, "Email is too long!").email({ message: "Email is invalid!" }),
  message: z.string().trim().min(10, "Message is too short!").max(5000, "Message is too long!"),
});
export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for") ?? "unknown";
    if (isRateLimited(ip)) {
      return Response.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }

    const body = await req.json();
    const {
      success: zodSuccess,
      data: zodData,
      error: zodError,
    } = Email.safeParse(body);
    if (!zodSuccess)
      return Response.json({ error: zodError?.message }, { status: 400 });

    const client = getResend();
    if (!client) {
      return Response.json(
        { error: "The contact form isn't set up yet. Please reach out on LinkedIn." },
        { status: 503 }
      );
    }

    const { data: resendData, error: resendError } = await client.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_EMAIL as string],
      subject: "Contact me from portfolio",
      react: EmailTemplate({
        fullName: zodData.fullName,
        email: zodData.email,
        message: zodData.message,
      }) as React.ReactElement,
    });

    if (resendError) {
      return Response.json({ error: "Failed to send email" }, { status: 500 });
    }

    return Response.json(resendData);
  } catch (error) {
    console.error("[contact] send failed", error);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
