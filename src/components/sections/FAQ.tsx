"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "What format are the products delivered in?", a: "All products are delivered as instant digital downloads — ZIP files containing PDFs, Notion templates, Markdown files, and/or code. You'll get download links immediately after purchase via email." },
  { q: "Do I need any specific tools to use the products?", a: "Most products work with free tools: Notion (free tier), VS Code (free), and standard browsers. Some templates reference AI tools like ChatGPT/Claude — a free account is sufficient for most use cases." },
  { q: "Can I use these for commercial projects?", a: "Yes! All products come with a personal + commercial use license. You can use them in client projects, your own products, and commercial work." },
  { q: "Is there a refund policy?", a: "Yes — 7-day money-back guarantee on all paid products, no questions asked. Just email support@nexakit.com." },
  { q: "How are products updated?", a: "When a product is updated, existing customers get a re-download link via email automatically. Lifetime updates are included with every purchase." },
  { q: "Do you offer student discounts?", a: "Our prices are already student-friendly by design. We also release free products regularly. Sign up for the newsletter to get notified of special offers." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-24 px-4 sm:px-6 bg-[#111118]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold mb-4">
            Frequently asked <span className="gradient-text">questions</span>
          </h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="glass rounded-xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
                <span className="font-medium pr-4">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-white/5 pt-4">{faq.a}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
