import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

const incoterms = new Set([
  "EXW",
  "FCA",
  "CPT",
  "CIP",
  "DAP",
  "DPU",
  "DDP",
  "FAS",
  "FOB",
  "CFR",
  "CIF",
]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getTrimmedString(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 && trimmed.length <= maxLength ? trimmed : null;
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json(
      { error: "Send quote details as JSON." },
      { status: 415 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const fields = body as Record<string, unknown>;
  const contactName = getTrimmedString(fields.contactName, 120);
  const email = getTrimmedString(fields.email, 254);
  const companyName = getTrimmedString(fields.companyName, 200);
  const productOrHsCode = getTrimmedString(fields.productOrHsCode, 200);
  const originPort = getTrimmedString(fields.originPort, 120);
  const destinationPort = getTrimmedString(fields.destinationPort, 120);
  const selectedIncoterm = getTrimmedString(fields.incoterms, 3);
  const targetVolume = getTrimmedString(fields.targetVolume, 160);

  if (
    !contactName ||
    !email ||
    !companyName ||
    !productOrHsCode ||
    !originPort ||
    !destinationPort ||
    !selectedIncoterm ||
    !targetVolume
  ) {
    return NextResponse.json(
      { error: "Complete every required quote field using valid values." },
      { status: 400 },
    );
  }

  if (!emailPattern.test(email) || !incoterms.has(selectedIncoterm)) {
    return NextResponse.json(
      { error: "Enter a valid email address and select a valid Incoterm." },
      { status: 400 },
    );
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseSecretKey =
    process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  const resendApiKey = process.env.RESEND_API_KEY;
  const notificationTo = process.env.TRADE_INQUIRY_TO_EMAIL?.trim();
  const notificationFrom = process.env.TRADE_INQUIRY_FROM_EMAIL?.trim();

  if (
    !supabaseUrl ||
    !supabaseSecretKey ||
    !resendApiKey ||
    !notificationTo ||
    !notificationFrom ||
    !emailPattern.test(notificationTo) ||
    !emailPattern.test(notificationFrom)
  ) {
    return NextResponse.json(
      {
        error:
          "Trade inquiries are not configured yet. Please try again later.",
      },
      { status: 503 },
    );
  }

  let notificationResponse: Response;
  try {
    notificationResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: notificationFrom,
        to: [notificationTo],
        reply_to: email,
        subject: `New trade inquiry from ${contactName}`,
        text: [
          "A new trade inquiry was submitted on the Sandeep Global website.",
          "",
          `Contact name: ${contactName}`,
          `Email: ${email}`,
          `Company: ${companyName}`,
          `Product / HS code: ${productOrHsCode}`,
          `Origin port: ${originPort}`,
          `Destination port: ${destinationPort}`,
          `Incoterms: ${selectedIncoterm}`,
          `Target volume: ${targetVolume}`,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
  } catch (error) {
    console.error("Could not reach the email notification service.", error);
    return NextResponse.json(
      { error: "Unable to send your inquiry right now. Please try again." },
      { status: 502 },
    );
  }

  if (!notificationResponse.ok) {
    console.error("Resend rejected a trade inquiry notification.", {
      status: notificationResponse.status,
    });
    return NextResponse.json(
      { error: "Unable to send your inquiry right now. Please try again." },
      { status: 502 },
    );
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseSecretKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    const { error } = await supabase.from("quote_requests").insert({
      company_name: companyName,
      contact_name: contactName,
      email,
      product_or_hs_code: productOrHsCode,
      origin_port: originPort,
      destination_port: destinationPort,
      incoterms: selectedIncoterm,
      target_volume: targetVolume,
    });

    if (error) {
      console.error("Supabase quote insert failed.", { code: error.code });
      return NextResponse.json(
        {
          error:
            "Your inquiry was emailed to our team, but could not be saved to our records. Please contact us if you do not hear back.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json(
      { message: "Your trade inquiry has been sent to our team." },
      { status: 201 },
    );
  } catch (error) {
    console.error("Could not connect to Supabase to submit a quote request.", error);
    return NextResponse.json(
      { error: "Unable to reach the quote service right now." },
      { status: 502 },
    );
  }
}
