"use client";

import { useState, type FormEvent } from "react";

type SubmissionStatus = "idle" | "submitting" | "success" | "error";

const inputClassName =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#245B9E] focus:ring-2 focus:ring-[#245B9E]/20";
const labelClassName = "mb-1.5 block text-sm font-medium text-slate-700";

const incoterms = [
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
];

export default function QuoteForm() {
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setFeedback("");

    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as {
        error?: string;
        message?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setFeedback(result.error ?? "Unable to submit your quote request.");
        return;
      }

      form.reset();
      setStatus("success");
      setFeedback(result.message ?? "Your quote request has been submitted.");
    } catch {
      setStatus("error");
      setFeedback("Unable to reach the quote service. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label className={labelClassName} htmlFor="contact-name">
          Contact Name
        </label>
        <input
          className={inputClassName}
          id="contact-name"
          name="contactName"
          autoComplete="name"
          maxLength={120}
          required
        />
      </div>
      <div>
        <label className={labelClassName} htmlFor="email">
          Work Email
        </label>
        <input
          className={inputClassName}
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
        />
      </div>
      <div>
        <label className={labelClassName} htmlFor="company-name">
          Company Name
        </label>
        <input
          className={inputClassName}
          id="company-name"
          name="companyName"
          autoComplete="organization"
          maxLength={200}
          required
        />
      </div>
      <div>
        <label className={labelClassName} htmlFor="product-or-hs-code">
          Product / HS Code
        </label>
        <input
          className={inputClassName}
          id="product-or-hs-code"
          name="productOrHsCode"
          maxLength={200}
          required
        />
      </div>
      <div>
        <label className={labelClassName} htmlFor="origin-port">
          Origin Port
        </label>
        <input
          className={inputClassName}
          id="origin-port"
          name="originPort"
          maxLength={120}
          required
        />
      </div>
      <div>
        <label className={labelClassName} htmlFor="destination-port">
          Destination Port
        </label>
        <input
          className={inputClassName}
          id="destination-port"
          name="destinationPort"
          maxLength={120}
          required
        />
      </div>
      <div>
        <label className={labelClassName} htmlFor="incoterms">
          Incoterms
        </label>
        <select
          className={inputClassName}
          id="incoterms"
          name="incoterms"
          defaultValue=""
          required
        >
          <option value="" disabled>
            Select an Incoterm
          </option>
          {incoterms.map((incoterm) => (
            <option key={incoterm} value={incoterm}>
              {incoterm}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className={labelClassName} htmlFor="target-volume">
          Target Volume
        </label>
        <input
          className={inputClassName}
          id="target-volume"
          name="targetVolume"
          maxLength={160}
          required
        />
      </div>
      <div className="sm:col-span-2">
        <button
          className="inline-flex items-center gap-2 rounded-lg bg-[#245B9E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E4D84] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245B9E] disabled:cursor-wait disabled:bg-slate-400"
          type="submit"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Submitting..." : "Submit Trade Inquiry"}
        </button>
      </div>
      {feedback && (
        <p
          className={`sm:col-span-2 text-sm ${
            status === "error" ? "text-red-700" : "text-emerald-700"
          }`}
          role={status === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          {feedback}
        </p>
      )}
    </form>
  );
}
