"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, CheckCircle } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? "success" : "error");
      if (res.ok) setEmail("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="glass rounded-3xl p-8 sm:p-12 text-center glow-border">
          <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 flex items-center justify-center mx-auto mb-6">
            <Mail className="w-7 h-7 text-indigo-400" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">Get free tools + updates</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Join 2,400+ builders. Get free templates, AI tips, and early access to new products — every week.
          </p>

          {status === "success" ? (
            <div className="flex items-center justify-center gap-2 text-emerald-400 font-medium">
              <CheckCircle className="w-5 h-5" />
              You&apos;re in! Check your inbox for your free resume kit.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)}
                className="flex-1 h-12 px-4 rounded-lg border border-white/10 bg-white/5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required />
              <button type="submit" disabled={status === "loading"}
                className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg px-6 h-12 font-medium text-sm transition-colors whitespace-nowrap">
                {status === "loading" ? "Joining..." : "Get Free Kit"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {status === "error" && <p className="text-red-400 text-sm mt-3">Something went wrong. Try again.</p>}
          <p className="text-xs text-muted-foreground mt-4">No spam. Unsubscribe anytime. Free resume kit delivered immediately.</p>
        </motion.div>
      </div>
    </section>
  );
}
