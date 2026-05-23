"use client";
import { motion } from "framer-motion";
import { Sparkles, Shield, Zap, Globe, RefreshCw, HeartHandshake } from "lucide-react";

const features = [
  { icon: Sparkles, title: "AI-Powered Everything", description: "Every product is designed to work with AI tools — prompts are battle-tested, templates are AI-ready.", color: "#6366F1" },
  { icon: Zap, title: "Instant Download", description: "Buy once, download instantly. No subscriptions required for core products.", color: "#8B5CF6" },
  { icon: Shield, title: "Quality Guaranteed", description: "Every product is reviewed and tested. 7-day money-back guarantee on all paid products.", color: "#06B6D4" },
  { icon: Globe, title: "Works Globally", description: "All products are designed for international use. English-first, globally applicable.", color: "#10B981" },
  { icon: RefreshCw, title: "Lifetime Updates", description: "Products get updated as AI tools evolve. You get updates for free, forever.", color: "#F59E0B" },
  { icon: HeartHandshake, title: "Student-Friendly Pricing", description: "Premium quality at prices designed for students and early-career professionals.", color: "#EC4899" },
];

export default function Features() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-[#111118]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Why builders choose <span className="gradient-text">NexaKit</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            We don&apos;t just sell templates. We sell systems that give you an unfair advantage.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div key={feature.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6 hover:glow-border transition-all duration-300">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: feature.color + "20" }}>
                <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
              </div>
              <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
