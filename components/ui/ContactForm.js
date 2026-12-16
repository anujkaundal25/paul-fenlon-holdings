"use client";

import { useState } from "react";
import { biz, services } from "@/lib/data";

const endpoint = "https://api.web3forms.com/submit";
const accessKey = "c0017de2-7b6c-4780-8ca1-066fdf2aa2d0";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.append("access_key", accessKey);

    setBusy(true);
    setStatus("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Form submission failed.");
      }

      form.reset();
      setStatus("Your inquiry was sent.");
    } catch {
      setStatus(`Your inquiry could not be sent. Try again, or email ${biz.email}.`);
    } finally {
      setBusy(false);
    }
  }

  const today = new Date().toISOString().slice(0, 10);
  const fields = [
    ["Full Name", "text"],
    ["Email Address", "email"],
    ["Phone Number", "tel"],
    ["Preferred Event Date", "date"],
    ["Estimated Number of Guests", "number"],
    ["Event Location", "text"],
  ];

  return (
    <form onSubmit={submit} className="grid gap-5 text-sm font-semibold sm:grid-cols-2">
      {fields.map(([label, type]) => (
        <label key={label}>
          {label}
          <input
            name={label}
            type={type}
            required
            className="field"
            min={type === "date" ? today : type === "number" ? 1 : undefined}
            pattern={type === "tel" ? "[0-9+() .\\-]{7,}" : undefined}
          />
        </label>
      ))}
      <label>
        Event Type
        <select name="Event Type" required defaultValue="" className="field">
          <option value="" disabled>Choose one</option>
          {services.map((service) => (
            <option key={service.id}>{service.name}</option>
          ))}
        </select>
      </label>
      <label className="sm:col-span-2">
        Additional Message (optional)
        <textarea name="Additional Message" rows="5" className="field" />
      </label>
      <div className="sm:col-span-2">
        <button disabled={busy} className="btn btn-gold">
          {busy ? "Sending…" : "Send Event Inquiry"}
        </button>
        <p role="status" className="mt-3 font-normal text-slate2">{status}</p>
      </div>
    </form>
  );
}
