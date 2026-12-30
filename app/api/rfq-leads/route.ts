import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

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
      { error: "Send RFQ details as JSON." },
      { status: 415 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const fields = body as Record<string, unknown>;
  const origin = getTrimmedString(fields.origin, 120);
  const destination = getTrimmedString(fields.destination, 120);
  const categorySlug = getTrimmedString(fields.categorySlug, 100);
  const rawCargoNotes = fields.cargoNotes;
  const cargoNotes =
    typeof rawCargoNotes === "string" && rawCargoNotes.trim().length > 0
      ? getTrimmedString(rawCargoNotes, 1000)
      : null;
  const rawEmail = fields.companyEmail;
  const companyEmail =
    typeof rawEmail === "string" && rawEmail.trim().length > 0
      ? getTrimmedString(rawEmail, 254)
      : null;

  if (
    !origin ||
    !destination ||
    !categorySlug ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(categorySlug) ||
    (typeof rawCargoNotes === "string" &&
      rawCargoNotes.trim().length > 0 &&
      !cargoNotes) ||
    (rawCargoNotes !== undefined &&
      rawCargoNotes !== null &&
      typeof rawCargoNotes !== "string") ||
    (typeof rawEmail === "string" &&
      rawEmail.trim().length > 0 &&
      !companyEmail) ||
    (rawEmail !== undefined && rawEmail !== null && typeof rawEmail !== "string")
  ) {
    return NextResponse.json(
      {
        error:
          "Enter a valid origin, destination, cargo type, and optional work email.",
      },
      { status: 400 },
    );
  }

  if (companyEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(companyEmail)) {
    return NextResponse.json(
      { error: "Enter a valid work email address." },
      { status: 400 },
    );
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseSecretKey =
    process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !supabaseSecretKey) {
    return NextResponse.json(
      { error: "RFQ submissions are not configured yet. Please try again later." },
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

    const { data: category, error: categoryError } = await supabase
      .from("categories")
      .select("id, name")
      .eq("slug", categorySlug)
      .eq("is_active", true)
      .maybeSingle();

    if (categoryError) {
      console.error("Supabase RFQ category lookup failed.", {
        code: categoryError.code,
      });
      return NextResponse.json(
        { error: "Unable to validate the selected cargo category." },
        { status: 502 },
      );
    }

    if (!category) {
      return NextResponse.json(
        { error: "Select an active cargo category." },
        { status: 400 },
      );
    }

    const { error } = await supabase.from("rfq_leads").insert({
      origin,
      destination,
      category_id: category.id,
      cargo_notes: cargoNotes ?? category.name,
      company_email: companyEmail,
    });

    if (error) {
      console.error("Supabase RFQ lead insert failed.", { code: error.code });
      return NextResponse.json(
        { error: "Unable to submit your RFQ right now." },
        { status: 502 },
      );
    }

    return NextResponse.json(
      { message: "Your RFQ has been submitted. Our trade desk will follow up." },
      { status: 201 },
    );
  } catch (error) {
    console.error("Could not connect to Supabase to submit an RFQ lead.", error);
    return NextResponse.json(
      { error: "Unable to reach the RFQ service right now." },
      { status: 502 },
    );
  }
}
