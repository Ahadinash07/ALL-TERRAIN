import { NextRequest, NextResponse } from "next/server";

const ALLOWED_SERVICES = new Set([
  "Tree Removal",
  "Tree Trimming",
  "Tree Pruning",
  "Emergency Tree Service",
  "Tree Cleanup & Hauling",
  "Other",
]);

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/heic",
  "image/heif",
]);

const MAX_FILES = 5;
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const rateLimitStore = new Map<string, number[]>();

function cleanInput(value: FormDataEntryValue | null, maxLen = 500): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLen);
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many estimate requests from this device. Please call (510) 500-2651 directly for immediate assistance.",
        },
        { status: 429 }
      );
    }

    const formData = await req.formData();

    // 1. Silent Honeypot trap
    const honeypot = cleanInput(formData.get("company_website"), 200);
    if (honeypot.length > 0) {
      return NextResponse.json({
        ok: true,
        message:
          "Thank you for contacting All Terrain Tree Service Inc. Your request has been received. Our team will get in touch with you.",
      });
    }

    // 2. Minimum human engagement timing check
    const renderedAtRaw = Number(formData.get("renderedAt") || 0);
    if (!renderedAtRaw || Date.now() - renderedAtRaw < 1500) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please take a moment to review your details and resubmit.",
        },
        { status: 400 }
      );
    }

    // 3. Optional Cloudflare Turnstile verification + form origin token check
    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim();
    const turnstileToken = cleanInput(formData.get("cf-turnstile-response"), 2048);

    if (turnstileSecret) {
      if (!turnstileToken) {
        return NextResponse.json(
          { ok: false, error: "Please complete the verification check." },
          { status: 400 }
        );
      }
      const verifyRes = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            secret: turnstileSecret,
            response: turnstileToken,
            remoteip: ip,
          }),
        }
      );
      const verifyData = (await verifyRes.json()) as { success?: boolean };
      if (!verifyData.success) {
        return NextResponse.json(
          { ok: false, error: "Verification failed. Please try again." },
          { status: 400 }
        );
      }
    } else {
      const interactionToken = cleanInput(formData.get("interactionToken"), 64);
      if (!interactionToken || !interactionToken.startsWith("atts-")) {
        return NextResponse.json(
          {
            ok: false,
            error: "Invalid form session. Please refresh and try again.",
          },
          { status: 400 }
        );
      }
    }

    // 4. Field validation
    const fullName = cleanInput(formData.get("fullName"), 120);
    const phone = cleanInput(formData.get("phone"), 40);
    const email = cleanInput(formData.get("email"), 160);
    const cityZip = cleanInput(formData.get("cityZip"), 120);
    const serviceRequired = cleanInput(formData.get("serviceRequired"), 80);
    const description = cleanInput(formData.get("description"), 2500);

    if (fullName.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your full name." },
        { status: 400 }
      );
    }
    if (!isValidPhone(phone)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid 10-digit phone number." },
        { status: 400 }
      );
    }
    if (!isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (cityZip.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your property city or ZIP code." },
        { status: 400 }
      );
    }
    if (!ALLOWED_SERVICES.has(serviceRequired)) {
      return NextResponse.json(
        { ok: false, error: "Please select a valid tree service option." },
        { status: 400 }
      );
    }

    // 5. Optional photo attachments validation
    const uploadedEntries = formData.getAll("photos");
    const files = uploadedEntries.filter(
      (entry): entry is File => entry instanceof File && entry.size > 0
    );

    if (files.length > MAX_FILES) {
      return NextResponse.json(
        { ok: false, error: `Please upload at most ${MAX_FILES} photos.` },
        { status: 400 }
      );
    }

    const attachments: Array<{ filename: string; content: string }> = [];
    for (const file of files) {
      if (file.size > MAX_FILE_SIZE_BYTES) {
        return NextResponse.json(
          {
            ok: false,
            error: `Image "${file.name}" exceeds the 5MB per-photo limit.`,
          },
          { status: 400 }
        );
      }
      if (file.type && !ALLOWED_MIME_TYPES.has(file.type.toLowerCase())) {
        return NextResponse.json(
          {
            ok: false,
            error: `Unsupported file format for "${file.name}". Please upload image files only.`,
          },
          { status: 400 }
        );
      }
      const buffer = Buffer.from(await file.arrayBuffer());
      attachments.push({
        filename: file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80),
        content: buffer.toString("base64"),
      });
    }

    // 6. Dispatch to designated business email (Resend) or webhook if configured
    const recipientEmail = process.env.ESTIMATE_RECIPIENT_EMAIL?.trim();
    const resendKey = process.env.RESEND_API_KEY?.trim();
    const webhookUrl = process.env.ESTIMATE_WEBHOOK_URL?.trim();

    const textSummary = [
      `New Free Estimate Request - All Terrain Tree Service Inc.`,
      `---------------------------------------------------------`,
      `Full Name: ${fullName}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `City / ZIP: ${cityZip}`,
      `Service Required: ${serviceRequired}`,
      `Project Description: ${description || "(None provided)"}`,
      `Photos Attached: ${attachments.length}`,
      `Submitted At: ${new Date().toISOString()}`,
    ].join("\n");

    if (resendKey && recipientEmail) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "All Terrain Website <estimates@allterraintreeserviceinc.com>",
          to: [recipientEmail],
          reply_to: email,
          subject: `Free Estimate Request: ${serviceRequired} in ${cityZip} (${fullName})`,
          text: textSummary,
          attachments: attachments.map((a) => ({
            filename: a.filename,
            content: a.content,
          })),
        }),
      });

      if (!resendRes.ok) {
        console.error("Resend dispatch failed:", await resendRes.text());
        return NextResponse.json(
          {
            ok: false,
            error:
              "We could not deliver your request electronically. Please call (510) 500-2651 for immediate service.",
          },
          { status: 502 }
        );
      }
    } else if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          cityZip,
          serviceRequired,
          description,
          photoCount: attachments.length,
          submittedAt: new Date().toISOString(),
        }),
      });
    } else {
      console.info("[Estimate Lead Logged]", {
        fullName,
        phone,
        email,
        cityZip,
        serviceRequired,
        photoCount: attachments.length,
      });
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you for contacting All Terrain Tree Service Inc. Your request has been received. Our team will get in touch with you.",
    });
  } catch (error) {
    console.error("Estimate submission error:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Something went wrong submitting your estimate request. Please call or text (510) 500-2651.",
      },
      { status: 500 }
    );
  }
}
