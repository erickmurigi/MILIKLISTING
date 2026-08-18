"use client";

import { useState } from "react";
import { submitListingLead } from "../lib/api";

export default function LeadForm({ unitId }) {
  const [form, setForm] = useState({ fullName: "", phone: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [error, setError] = useState("");

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-milik focus:ring-4 focus:ring-milik/10";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || (!form.phone.trim() && !form.email.trim())) {
      setError("Please enter your name and a phone number or email.");
      return;
    }
    setStatus("submitting");
    setError("");
    try {
      await submitListingLead({ unitId, ...form });
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="flex items-start gap-2.5 rounded-xl border border-milik-accent/30 bg-milik-accent/10 p-4">
        <svg viewBox="0 0 24 24" fill="none" className="mt-0.5 h-5 w-5 flex-shrink-0 text-milik-accent">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
          <path d="m8.5 12.5 2.3 2.3L15.5 9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="text-sm font-semibold text-milik">
          Thanks! Your inquiry has been sent — the property manager will reach out shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <p className="font-heading text-sm font-extrabold text-slate-900">Contact about this unit</p>
      <div>
        <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full name" className={inputClass} disabled={status === "submitting"} />
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className={inputClass} disabled={status === "submitting"} />
        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" className={inputClass} disabled={status === "submitting"} />
      </div>
      <div>
        <textarea name="message" value={form.message} onChange={handleChange} rows={3} placeholder="Message (optional)" className={`${inputClass} resize-none`} disabled={status === "submitting"} />
      </div>

      {error && <p className="text-xs font-semibold text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-milik-orange py-3 text-sm font-bold text-white shadow-card transition-colors hover:bg-orange-600 disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
              <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
            Sending…
          </>
        ) : (
          "Contact About This Unit"
        )}
      </button>
    </form>
  );
}
