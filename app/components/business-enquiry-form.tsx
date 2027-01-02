"use client";

import { useState, type FormEvent } from "react";

export type EnquiryPath = "buyer" | "supplier" | "business_partner";

type BusinessEnquiryFormProps = {
  initialEnquiryPath: EnquiryPath;
  initialMarket: string;
};

type SubmissionStatus = "idle" | "submitting" | "success" | "error";

const inputClassName =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#245B9E] focus:ring-2 focus:ring-[#245B9E]/20";
const labelClassName = "mb-1.5 block text-sm font-medium text-slate-700";

const enquiryPaths: { value: EnquiryPath; label: string }[] = [
  { value: "buyer", label: "Buyer" },
  { value: "supplier", label: "Supplier" },
  { value: "business_partner", label: "Business Partner" },
];

const markets = ["India", "China", "USA", "Europe"];
const requirementTypes = [
  "Product sourcing",
  "Product supply",
  "Procurement support",
  "Business partnership",
  "Business consultancy",
  "Other",
];
const businessScales = [
  "Pilot / sample order",
  "Small commercial order",
  "Medium-scale",
  "Large / recurring",
  "To be discussed",
];

export default function BusinessEnquiryForm({
  initialEnquiryPath,
  initialMarket,
}: BusinessEnquiryFormProps) {
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setFeedback("");

    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/business-enquiries", {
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
        setFeedback(result.error ?? "Unable to send your enquiry.");
        return;
      }

      form.reset();
      setStatus("success");
      setFeedback(result.message ?? "Your enquiry has been sent.");
    } catch {
      setStatus("error");
      setFeedback("Unable to reach the enquiry service. Please try again.");
    }
  }

  return (
    <form
      id="enquiry-form"
      onSubmit={handleSubmit}
      className="grid scroll-mt-24 gap-5 sm:grid-cols-2"
    >
      <div>
        <label className={labelClassName} htmlFor="enquiry-path">
          I am a
        </label>
        <select
          className={inputClassName}
          id="enquiry-path"
          name="enquiryType"
          defaultValue={initialEnquiryPath}
          required
        >
          {enquiryPaths.map((path) => (
            <option key={path.value} value={path.value}>
              {path.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className={labelClassName} htmlFor="business-market">
          Target market
        </label>
        <select
          className={inputClassName}
          id="business-market"
          name="market"
          defaultValue={initialMarket}
        >
          <option value="">Select a market (optional)</option>
          {markets.map((market) => (
            <option key={market} value={market}>
              {market}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className={labelClassName} htmlFor="business-contact-name">
          Contact name
        </label>
        <input
          className={inputClassName}
          id="business-contact-name"
          name="contactName"
          autoComplete="name"
          maxLength={120}
          required
        />
      </div>
      <div>
        <label className={labelClassName} htmlFor="business-company-name">
          Company name
        </label>
        <input
          className={inputClassName}
          id="business-company-name"
          name="companyName"
          autoComplete="organization"
          maxLength={200}
          required
        />
      </div>
      <div>
        <label className={labelClassName} htmlFor="business-email">
          Business email
        </label>
        <input
          className={inputClassName}
          id="business-email"
          name="businessEmail"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
        />
      </div>
      <div>
        <label className={labelClassName} htmlFor="business-phone">
          Phone (optional)
        </label>
        <input
          className={inputClassName}
          id="business-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={40}
        />
      </div>
      <div>
        <label className={labelClassName} htmlFor="requirement-type">
          Requirement type
        </label>
        <select
          className={inputClassName}
          id="requirement-type"
          name="requirementType"
          defaultValue=""
          required
        >
          <option value="" disabled>
            Select a requirement
          </option>
          {requirementTypes.map((requirement) => (
            <option key={requirement} value={requirement}>
              {requirement}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className={labelClassName} htmlFor="estimated-scale">
          Estimated business scale
        </label>
        <select
          className={inputClassName}
          id="estimated-scale"
          name="estimatedScale"
          defaultValue=""
          required
        >
          <option value="" disabled>
            Select an estimate
          </option>
          {businessScales.map((scale) => (
            <option key={scale} value={scale}>
              {scale}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className={labelClassName} htmlFor="business-details">
          Additional details (optional)
        </label>
        <textarea
          className={`${inputClassName} min-h-28 resize-y`}
          id="business-details"
          name="details"
          maxLength={2000}
          placeholder="Share your product, service, market, or partnership requirements."
        />
      </div>
      <div className="sm:col-span-2">
        <button
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#245B9E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E4D84] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245B9E] disabled:cursor-wait disabled:bg-slate-400"
          type="submit"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Sending..." : "Send Business Enquiry"}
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
      <p className="sm:col-span-2 text-xs leading-relaxed text-slate-500">
        Your enquiry details will be forwarded to the Sandeep Global team by
        email so we can follow up.
      </p>
    </form>
  );
}
