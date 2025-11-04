"use client";
import { useState } from "react";

const initial = { name: "", email: "", phone: "", message: "" };

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setForm(initial);
    } catch (err) {
      setStatus("error");
      setError("Something went wrong. Please use the email link.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Your Name"
          className="bg-black/40 border-white/15 text-white placeholder-white/40 rounded-lg silver-border p-3 focus:outline-none focus:ring-2 focus:ring-white/20"
        />
        <input
          required
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="Email Address"
          className="bg-black/40 border-white/15 text-white placeholder-white/40 rounded-lg silver-border p-3 focus:outline-none focus:ring-2 focus:ring-white/20"
        />
      </div>
      <input
        type="tel"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        placeholder="Phone (optional)"
        className="bg-black/40 border-white/15 text-white placeholder-white/40 rounded-lg silver-border p-3 focus:outline-none focus:ring-2 focus:ring-white/20 w-full"
      />
      <textarea
        required
        rows={4}
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        placeholder="How can we help?"
        className="bg-black/40 border-white/15 text-white placeholder-white/40 rounded-lg silver-border p-3 focus:outline-none focus:ring-2 focus:ring-white/20 w-full"
      />
      <div className="flex items-center gap-3">
        <button
          disabled={status === "sending"}
          className="inline-flex items-center gap-2 rounded-lg bg-white text-black px-5 py-2.5 font-semibold hover:opacity-90 transition disabled:opacity-60"
        >
          {status === "sending" ? "Sending?" : "Send Message"}
        </button>
        <a
          href="mailto:connect@sahukargroup.com"
          className="text-sm text-white/70 underline hover:text-white"
        >
          or email connect@sahukargroup.com
        </a>
      </div>
      {status === "success" && (
        <div className="text-emerald-300 text-sm">Message sent. We?ll get back shortly.</div>
      )}
      {status === "error" && <div className="text-red-300 text-sm">{error}</div>}
    </form>
  );
}
