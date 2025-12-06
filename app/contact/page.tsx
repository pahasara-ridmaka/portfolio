"use client";
import React, { useState } from "react";
import NavBar from "../../components/NavBar";
import ProfileCard from "../../components/ProfileCard";

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  function validate(): boolean {
    const e: Partial<ContactFormData> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) {
      e.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      e.email = "Please enter a valid email";
    }
    if (!form.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    try {
      // Build mailto URL to open user's local email client
      const recipient = "pridmaka@gmail.com";
      const subject = form.subject?.trim()
        ? `${form.subject.trim()} — Website message from ${form.name?.trim() || "Anonymous"}`
        : `Website message from ${form.name?.trim() || "Anonymous"}`;
      const body = [
        `Message:`,
        form.message || "",
        "",
        `Name: ${form.name || ""}`,
        `Email: ${form.email || ""}`,
      ].join("\n");

      const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      // Store a local copy too
      let saved: any[] = [];
      try {
        const raw = localStorage.getItem("contactMessages");
        saved = JSON.parse(raw ?? "[]");
      } catch {
        saved = [];
      }
      const payload = { ...form, createdAt: new Date().toISOString(), id: Math.random().toString(36).slice(2, 9) };
      localStorage.setItem("contactMessages", JSON.stringify([payload, ...saved]));

      // Open the default mail client
      // Using window.location.href will attempt to launch the email app
      window.location.href = mailto;

      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen">

        <div className="col-span-12 md:col-span-6 lg:col-span-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <h2 className="text-xl font-bold">Contact</h2>
            <p className="text-sm text-slate-400">Send me a note — feedback, questions, or just hello.</p>
          </div>

          <div className="mt-4 bg-slate-900 border border-slate-800 rounded-xl p-4">
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 gap-4">
                <p className="text-xs text-slate-400">Submitting will open your default email app to send the message to pridmaka@gmail.com.</p>
                <div>
                  <label className="text-sm block text-slate-300 mb-1">Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(ev) => setForm((f) => ({ ...f, name: ev.target.value }))}
                    className="w-full rounded-md bg-slate-800 border border-slate-700 p-2 text-slate-100"
                  />
                  {errors.name && <div className="text-rose-400 text-xs mt-1">{errors.name}</div>}
                </div>

                <div>
                  <label className="text-sm block text-slate-300 mb-1">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(ev) => setForm((f) => ({ ...f, email: ev.target.value }))}
                    className="w-full rounded-md bg-slate-800 border border-slate-700 p-2 text-slate-100"
                  />
                  {errors.email && <div className="text-rose-400 text-xs mt-1">{errors.email}</div>}
                </div>

                <div>
                  <label className="text-sm block text-slate-300 mb-1">Subject (optional)</label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(ev) => setForm((f) => ({ ...f, subject: ev.target.value }))}
                    className="w-full rounded-md bg-slate-800 border border-slate-700 p-2 text-slate-100"
                  />
                </div>

                <div>
                  <label className="text-sm block text-slate-300 mb-1">Message</label>
                  <textarea
                    rows={6}
                    value={form.message}
                    onChange={(ev) => setForm((f) => ({ ...f, message: ev.target.value }))}
                    className="w-full rounded-md bg-slate-800 border border-slate-700 p-2 text-slate-100"
                  />
                  {errors.message && <div className="text-rose-400 text-xs mt-1">{errors.message}</div>}
                </div>

                <div className="flex items-center gap-4">
                  <button
                    type="submit"
                    className="bg-slate-700 hover:bg-slate-600 text-slate-100 px-4 py-2 rounded-md disabled:opacity-60"
                    disabled={submitting}
                  >
                    {submitting ? "Sending…" : "Send message"}
                  </button>
                  {sent && <span className="text-sm text-green-400">Message sent!</span>}
                </div>
              </div>
            </form>
          </div>
        </div>
        
    </main>
  );
}
