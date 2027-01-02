"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Clock3,
  LoaderCircle,
  MapPin,
  Search,
  Truck,
} from "lucide-react";

type TrackingCheckpoint = {
  message: string;
  location: string | null;
  time: string | null;
};

type TrackingResult = {
  id: string | null;
  trackingNumber: string;
  carrier: string | null;
  status: string | null;
  updatedAt: string | null;
  trackingUrl: string | null;
  checkpoints: TrackingCheckpoint[];
};

type TrackingApiResponse = {
  error?: string;
  tracking?: TrackingResult;
};

function formatStatus(status: string | null) {
  if (!status) {
    return "Tracking request received";
  }

  return status
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ");
}

function formatDate(value: string | null) {
  if (!value) {
    return "Time not provided";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default function TrackingLookup() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [carrier, setCarrier] = useState("");
  const [consent, setConsent] = useState(false);
  const [result, setResult] = useState<TrackingResult | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function requestTracking(
    event: FormEvent<HTMLFormElement>,
    trackingId?: string,
  ) {
    event.preventDefault();
    setError("");
    if (!trackingId) {
      setResult(null);
    }
    setIsLoading(true);

    try {
      const response = await fetch("/api/tracking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
        body: JSON.stringify({
          consent,
          ...(trackingId
            ? { trackingId }
            : { trackingNumber: trackingNumber.trim(), carrier: carrier.trim() }),
        }),
      });

      let payload: TrackingApiResponse;
      try {
        payload = (await response.json()) as TrackingApiResponse;
      } catch {
        throw new Error("The tracking service returned an unreadable response.");
      }

      if (!response.ok || !payload.tracking) {
        throw new Error(payload.error ?? "Tracking could not be retrieved.");
      }

      setResult(payload.tracking);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The tracking request could not be completed. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <form
        onSubmit={(event) => requestTracking(event)}
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
      >
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#245B9E]/10 text-[#245B9E]">
            <Truck className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-xl font-semibold text-[#102641] sm:text-2xl">
              Track a shipment
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Enter the carrier tracking number. If you know the carrier, add
              its tracking code to improve matching.
            </p>
          </div>
        </div>

        <label
          htmlFor="tracking-number"
          className="mt-6 block text-sm font-semibold text-[#102641]"
        >
          Tracking number
        </label>
        <input
          id="tracking-number"
          name="trackingNumber"
          autoComplete="off"
          required
          maxLength={128}
          value={trackingNumber}
          onChange={(event) => setTrackingNumber(event.target.value)}
          placeholder="Enter your tracking number"
          className="mt-2 min-h-12 w-full rounded-lg border border-slate-300 px-4 text-base text-[#102641] outline-none transition placeholder:text-slate-400 focus:border-[#245B9E] focus:ring-4 focus:ring-[#245B9E]/10"
        />

        <label
          htmlFor="carrier-code"
          className="mt-4 block text-sm font-semibold text-[#102641]"
        >
          Carrier code <span className="font-normal text-slate-500">(optional)</span>
        </label>
        <input
          id="carrier-code"
          name="carrier"
          autoComplete="organization"
          maxLength={80}
          value={carrier}
          onChange={(event) => setCarrier(event.target.value)}
          placeholder="For example: dhl, fedex, ups"
          className="mt-2 min-h-12 w-full rounded-lg border border-slate-300 px-4 text-base text-[#102641] outline-none transition placeholder:text-slate-400 focus:border-[#245B9E] focus:ring-4 focus:ring-[#245B9E]/10"
        />
        <p className="mt-2 text-xs leading-relaxed text-slate-500">
          Leave this blank to let the tracking service try to identify the carrier.
        </p>

        <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-slate-600">
          <input
            type="checkbox"
            required
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[#245B9E]"
          />
          <span>
            I agree to send this tracking number and carrier code (if entered)
            to AfterShip so it can retrieve carrier updates.
          </span>
        </label>

        <button
          type="submit"
          disabled={isLoading}
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#245B9E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1E4D84] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245B9E] disabled:cursor-wait disabled:opacity-70 sm:w-auto"
        >
          {isLoading ? (
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Search className="h-4 w-4" aria-hidden="true" />
          )}
          {isLoading ? "Checking shipment..." : "Get tracking update"}
        </button>

        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          Tracking is provided by AfterShip and reflects the latest information
          shared by the carrier. Updates may be delayed by the carrier.
        </p>

        {error && (
          <p
            role="alert"
            className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
          >
            {error}
          </p>
        )}
      </form>

      <section
        aria-label="Tracking result"
        aria-live="polite"
        className="min-h-72 rounded-2xl border border-slate-200 bg-[#F5F7FA] p-5 sm:p-7"
      >
        {!result ? (
          <div className="flex min-h-60 flex-col items-center justify-center text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#245B9E] shadow-sm">
              <Search className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-semibold text-[#102641]">
              Your shipment updates will appear here
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
              Submit a tracking number to request the latest carrier status and
              scan history.
            </p>
          </div>
        ) : (
          <div>
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#245B9E]">
                  Shipment status
                </p>
                <h3 className="mt-2 break-all text-lg font-semibold text-[#102641]">
                  {result.trackingNumber}
                </h3>
                {result.carrier && (
                  <p className="mt-1 text-sm capitalize text-slate-600">
                    Carrier: {result.carrier.replaceAll("-", " ")}
                  </p>
                )}
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#245B9E]/10 px-3 py-1.5 text-sm font-semibold capitalize text-[#245B9E]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#245B9E]"
                />
                {formatStatus(result.status)}
              </span>
            </div>

            {result.updatedAt && (
              <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                <Clock3 className="h-4 w-4" aria-hidden="true" />
                Provider last updated {formatDate(result.updatedAt)}
              </p>
            )}

            {result.checkpoints.length > 0 ? (
              <ol className="mt-6 grid gap-0">
                {result.checkpoints.map((checkpoint, index) => (
                  <li
                    key={`${checkpoint.time ?? "checkpoint"}-${index}`}
                    className="relative grid grid-cols-[1.25rem_1fr] gap-3 pb-6 last:pb-0"
                  >
                    {index < result.checkpoints.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute left-[0.55rem] top-5 h-full w-px bg-slate-300"
                      />
                    )}
                    <span className="relative z-10 mt-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#245B9E] bg-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#245B9E]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold leading-relaxed text-[#102641]">
                        {checkpoint.message}
                      </p>
                      {checkpoint.location && (
                        <p className="mt-1 flex items-start gap-1.5 text-xs leading-relaxed text-slate-600">
                          <MapPin
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          {checkpoint.location}
                        </p>
                      )}
                      <p className="mt-1 text-xs text-slate-500">
                        {formatDate(checkpoint.time)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
                No carrier scan is available yet. The status above is the latest
                update returned by the tracking provider.
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5">
              {result.id && (
                <form onSubmit={(event) => requestTracking(event, result.id ?? undefined)}>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#245B9E] px-4 py-2 text-sm font-semibold text-[#245B9E] transition hover:bg-[#245B9E]/5 disabled:opacity-60"
                  >
                    <Clock3 className="h-4 w-4" aria-hidden="true" />
                    Refresh status
                  </button>
                </form>
              )}
              {result.trackingUrl && (
                <a
                  href={result.trackingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 px-2 py-2 text-sm font-semibold text-[#245B9E] hover:text-[#102641]"
                >
                  Open carrier tracking
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
