import { NextResponse } from "next/server";

const afterShipBaseUrl = "https://api.aftership.com/tracking/2026-07";
const trackingNumberPattern = /^[^\u0000-\u001f\u007f]{1,128}$/;
const trackingIdPattern = /^[a-zA-Z0-9_-]{1,128}$/;
const carrierPattern = /^[a-zA-Z0-9-]{1,80}$/;

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(value: unknown, maxLength = 500): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, maxLength) : null;
}

function readInputString(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed || null;
}

function getTrackingObject(payload: unknown): JsonRecord | null {
  if (!isRecord(payload) || !isRecord(payload.data)) {
    return null;
  }

  const data = payload.data;
  return isRecord(data.tracking) ? data.tracking : data;
}

function safeTrackingUrl(value: unknown): string | null {
  const candidate = readString(value, 2048);
  if (!candidate) {
    return null;
  }

  try {
    const url = new URL(candidate);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function normalizeTracking(payload: unknown) {
  const tracking = getTrackingObject(payload);
  if (!tracking) {
    return null;
  }

  const checkpoints = Array.isArray(tracking.checkpoints)
    ? tracking.checkpoints
        .filter(isRecord)
        .slice(-30)
        .map((checkpoint) => ({
          message:
            readString(checkpoint.message) ??
            readString(checkpoint.subtag_message) ??
            "Shipment update",
          location: readString(checkpoint.location, 300),
          time: readString(checkpoint.checkpoint_time, 100),
        }))
        .reverse()
    : [];

  return {
    id: readString(tracking.id, 128),
    trackingNumber: readString(tracking.tracking_number, 128) ?? "",
    carrier:
      readString(tracking.courier_name, 120) ??
      readString(tracking.slug, 120),
    status: readString(tracking.subtag_message, 120) ?? readString(tracking.tag, 120),
    updatedAt: readString(tracking.updated_at, 100),
    trackingUrl:
      safeTrackingUrl(tracking.courier_tracking_link) ??
      safeTrackingUrl(tracking.aftership_tracking_url),
    checkpoints,
  };
}

function errorResponse(message: string, status: number) {
  return NextResponse.json(
    { error: message },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  const apiKey = process.env.AFTERSHIP_API_KEY;
  if (!apiKey) {
    return errorResponse(
      "Live tracking is not configured yet. Please contact our support team for help.",
      503,
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse("Enter a valid tracking request and try again.", 400);
  }

  if (!isRecord(body) || body.consent !== true) {
    return errorResponse(
      "Please confirm that your tracking details can be shared with our tracking provider.",
      400,
    );
  }

  const trackingId = readInputString(body.trackingId);
  const trackingNumber = readInputString(body.trackingNumber);
  const carrier = readInputString(body.carrier);

  if (trackingId && trackingNumber) {
    return errorResponse("Submit a tracking number or a tracking ID, not both.", 400);
  }

  if (trackingId && !trackingIdPattern.test(trackingId)) {
    return errorResponse("The tracking reference is not valid.", 400);
  }

  if (
    !trackingId &&
    (!trackingNumber || !trackingNumberPattern.test(trackingNumber))
  ) {
    return errorResponse("Enter a valid tracking number.", 400);
  }

  if (carrier && !carrierPattern.test(carrier)) {
    return errorResponse("Enter a valid carrier code, such as dhl or fedex.", 400);
  }

  const endpoint = trackingId
    ? `${afterShipBaseUrl}/trackings/${encodeURIComponent(trackingId)}`
    : `${afterShipBaseUrl}/trackings`;
  const requestBody = trackingId
    ? undefined
    : JSON.stringify({
        tracking_number: trackingNumber,
        ...(carrier ? { slug: carrier.toLowerCase() } : {}),
      });

  let providerResponse: Response;
  try {
    providerResponse = await fetch(endpoint, {
      method: trackingId ? "GET" : "POST",
      headers: {
        "as-api-key": apiKey,
        "Content-Type": "application/json",
      },
      ...(requestBody ? { body: requestBody } : {}),
      cache: "no-store",
      signal: AbortSignal.timeout(12_000),
    });
  } catch (error) {
    console.error("Unable to reach the AfterShip tracking API.", error);
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    return errorResponse(
      timedOut
        ? "The tracking service took too long to respond. Please try again."
        : "The tracking service could not be reached. Please try again shortly.",
      502,
    );
  }

  let providerPayload: unknown;
  try {
    providerPayload = await providerResponse.json();
  } catch (error) {
    console.error(
      "AfterShip returned an unreadable tracking response.",
      providerResponse.status,
      error,
    );
    return errorResponse("The tracking service returned an unreadable response.", 502);
  }

  if (!providerResponse.ok) {
    console.error("AfterShip tracking lookup failed.", {
      status: providerResponse.status,
      trackingId: trackingId ?? undefined,
    });

    if (providerResponse.status === 401 || providerResponse.status === 403) {
      return errorResponse(
        "The tracking service credentials need attention. Please contact support.",
        503,
      );
    }

    if (providerResponse.status === 404) {
      return errorResponse(
        "No tracking record was found. Check the tracking number or carrier and try again.",
        404,
      );
    }

    if (providerResponse.status === 409) {
      return errorResponse(
        "This tracking number is already registered. Contact support to help locate the latest update.",
        409,
      );
    }

    if (providerResponse.status === 429) {
      return errorResponse(
        "The tracking service is busy. Please wait a moment and try again.",
        429,
      );
    }

    return errorResponse(
      "The tracking provider could not process this request. Check the details or contact support.",
      502,
    );
  }

  const tracking = normalizeTracking(providerPayload);
  if (!tracking || !tracking.trackingNumber) {
    console.error("AfterShip tracking response did not contain a tracking record.");
    return errorResponse("The tracking provider returned incomplete shipment details.", 502);
  }

  return NextResponse.json(
    { tracking },
    { headers: { "Cache-Control": "no-store" } },
  );
}
