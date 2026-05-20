"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

const budgets = ["Under Rs. 25,000", "Rs. 25,000 - 50,000", "Rs. 50,000 - 1,00,000", "Rs. 1,00,000+"];

export function LeadForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const required = ["name", "businessName", "phone", "budget", "businessType"];
    const nextErrors: Record<string, string> = {};

    required.forEach((field) => {
      if (!String(form.get(field) || "").trim()) {
        nextErrors[field] = "This field is required.";
      }
    });

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(Object.fromEntries(form.entries())),
      });

      if (!response.ok) {
        const result = (await response.json().catch(() => null)) as { message?: string } | null;
        throw new Error(result?.message || "Email could not be sent.");
      }

      formElement.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrors({
        submission:
          error instanceof Error
            ? error.message
            : "Email could not be sent. Please contact us directly on WhatsApp.",
      });
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
        <h2 className="mt-4 text-2xl font-bold text-slate-950">Your request is received.</h2>
        <p className="mt-3 text-slate-600">Sailendra will review your business details and reply with the best next step.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-premium sm:p-7"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" error={errors.name} />
        <Field label="Business Name" name="businessName" error={errors.businessName} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone Number" name="phone" type="tel" error={errors.phone} />
        <Field label="Business Type" name="businessType" error={errors.businessType} placeholder="Clinic, real estate, ecommerce..." />
      </div>
      <label className="grid gap-2">
        <span className="text-sm font-semibold text-slate-800">Monthly Marketing Budget</span>
        <select
          name="budget"
          className="min-h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          defaultValue=""
        >
          <option value="" disabled>
            Select budget range
          </option>
          {budgets.map((budget) => (
            <option key={budget}>{budget}</option>
          ))}
        </select>
        {errors.budget && <span className="text-sm font-medium text-red-600">{errors.budget}</span>}
      </label>
      <label className="grid gap-2">
        <span className="text-sm font-semibold text-slate-800">Message</span>
        <textarea
          name="message"
          rows={5}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          placeholder="Tell me what you sell, your current challenge, and what result you want."
        />
      </label>
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" />}
        Submit Lead Request
      </button>
      {status === "error" && errors.submission && (
        <p className="text-center text-sm font-medium text-red-600">{errors.submission}</p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
  placeholder?: string;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold text-slate-800">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className="min-h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      />
      {error && <span className="text-sm font-medium text-red-600">{error}</span>}
    </label>
  );
}
