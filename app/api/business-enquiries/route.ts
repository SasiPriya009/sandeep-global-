import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const enquiryTypes = new Set(["buyer", "supplier", "business_partner"]);
const markets = new Set(["India", "China", "USA", "Europe"]);
const requirementTypes = new Set([
  "Product sourcing",
  "Product supply",
  "Procurement support",
  "Business partnership",
  "Business consultancy",
  "Other",
]);
const businessScales = new Set([
  "Pilot / sample order",
  "Small commercial order",
  "Medium-scale",
  "Large / recurring",
  "To be discussed",
]);

function getTrimmedString(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 && trimmed.length <= maxLength ? trimmed : null;
}

function getOptionalTrimmedString(
  value: unknown,
  maxLength: number,
): string | null | undefined {
  if (value === undefined || value === null) {
    return null;
  }
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }
  return trimmed.length <= maxLength ? trimmed : undefined;
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json(
      { error: "Send business enquiry details as JSON." },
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
  const contactName = getTrimmedString(fields.contactName, 120);
  const companyName = getTrimmedString(fields.companyName, 200);
  const businessEmail = getTrimmedString(fields.businessEmail, 254);
  const enquiryType = getTrimmedString(fields.enquiryType, 32);
  const market = getOptionalTrimmedString(fields.market, 40);
  const requirementType = getTrimmedString(fields.requirementType, 80);
  const estimatedScale = getTrimmedString(fields.estimatedScale, 80);
  const phone = getOptionalTrimmedString(fields.phone, 40);
  const details = getOptionalTrimmedString(fields.details, 2000);

  if (
    !contactName ||
    !companyName ||
    !businessEmail ||
    !enquiryType ||
    !requirementType ||
    !estimatedScale ||
    market === undefined ||
    phone === undefined ||
    details === undefined ||
    !emailPattern.test(businessEmail) ||
    !enquiryTypes.has(enquiryType) ||
    (market !== null && !markets.has(market)) ||
    !requirementTypes.has(requirementType) ||
    !businessScales.has(estimatedScale)
  ) {
    return NextResponse.json(
      {
        error:
          "Complete the required fields with a valid business email and select valid enquiry options.",
      },
      { status: 400 },
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const notificationTo = process.env.TRADE_INQUIRY_TO_EMAIL?.trim();
  const notificationFrom = process.env.TRADE_INQUIRY_FROM_EMAIL?.trim();
  if (
    !resendApiKey ||
    !notificationTo ||
    !notificationFrom ||
    !emailPattern.test(notificationTo) ||
    !emailPattern.test(notificationFrom)
  ) {
    return NextResponse.json(
      {
        error:
          "Business enquiries are not configured yet. Please try again later.",
      },
      { status: 503 },
    );
  }

  const enquiryLabel = enquiryType.replaceAll("_", " ");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: notificationFrom,
        to: [notificationTo],
        reply_to: businessEmail,
        subject: `New ${enquiryLabel} enquiry from ${companyName}`,
        text: [
          "A new business enquiry was submitted on the Sandeep Global website.",
          "",
          `Enquiry path: ${enquiryLabel}`,
          `Contact name: ${contactName}`,
          `Company: ${companyName}`,
          `Business email: ${businessEmail}`,
          `Phone: ${phone ?? "Not provided"}`,
          `Target market: ${market ?? "Not specified"}`,
          `Requirement type: ${requirementType}`,
          `Estimated business scale: ${estimatedScale}`,
          "",
          "Additional details:",
          details ?? "None provided",
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error("Resend rejected a business enquiry notification.", {
        status: response.status,
      });
      return NextResponse.json(
        { error: "Unable to send your enquiry right now. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json(
      { message: "Your enquiry has been sent to our team." },
      { status: 201 },
    );
  } catch (error) {
    console.error("Could not send a business enquiry notification.", error);
    return NextResponse.json(
      { error: "Unable to send your enquiry right now. Please try again." },
      { status: 502 },
    );
  }
}
