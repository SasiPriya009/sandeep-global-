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

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !incoterms.has(selectedIncoterm)) {
    return NextResponse.json(
      { error: "Enter a valid email address and select a valid Incoterm." },
      { status: 400 },
    );
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseSecretKey =
    process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !supabaseSecretKey) {
    return NextResponse.json(
      { error: "Quote submissions are not configured yet. Please try again later." },
      { status: 503 },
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
        { error: "Unable to submit your quote request right now." },
        { status: 502 },
      );
    }

    return NextResponse.json(
      { message: "Your quote request has been submitted." },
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
