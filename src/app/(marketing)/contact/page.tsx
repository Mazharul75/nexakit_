"use client";
import { useState } from "react";
import { Mail, MessageSquare, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 flex items-center justify-center mx-auto mb-6">
            <MessageSquare className="w-7 h-7 text-indigo-400" />
          </div>
          <h1 className="text-4xl font-extrabold mb-3">
            Get in <span className="gradient-text">touch</span>
          </h1>
          <p className="text-muted-foreground">Questions, feedback, or partnership inquiries — we respond within 24 hours.</p>
        </div>

        {status === "success" ? (
          <div className="glass rounded-2xl p-12 text-center">
            <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
            <h3 className="font-bold text-xl mb-2">Message sent!</h3>
            <p className="text-muted-foreground">We&apos;ll get back to you within 24 hours.</p>
          </div>
        ) : (
          <div className="glass rounded-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full h-11 px-4 rounded-lg border border-white/10 bg-white/5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full h-11 px-4 rounded-lg border border-white/10 bg-white/5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we help?"
                  className="w-full px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" />
              </div>
              {status === "error" && <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>}
              <button type="submit" disabled={status === "loading"}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg py-3 font-semibold text-sm transition-colors">
                {status === "loading" ? "Sending..." : "Send Message"}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/5 flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="w-4 h-4 text-indigo-400" />
              Or email directly: <a href="mailto:support@nexakit.com" className="text-indigo-400 hover:underline">support@nexakit.com</a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
