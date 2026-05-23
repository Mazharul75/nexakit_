"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Star, Users, Package } from "lucide-react";

const stats = [
  { icon: Users, value: "2,400+", label: "Builders" },
  { icon: Package, value: "24+", label: "Products" },
  { icon: Star, value: "4.9/5", label: "Rating" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <span className="inline-flex items-center gap-2 mb-6 border border-indigo-500/30 text-indigo-400 bg-indigo-500/10 rounded-full px-4 py-1.5 text-sm font-medium">
            ✦ New: AI Study System v2.0 just dropped
          </span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight mb-6">
          Ship faster with{" "}
          <span className="gradient-text">AI-powered</span>
          <br />tools &amp; templates
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Premium prompt packs, portfolio templates, resume systems, and productivity kits.
          Built for students and developers who want to move fast and look professional.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link href="/products"
            className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-8 py-3.5 font-semibold text-base transition-all glow-border">
            Browse Products <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/products/free-resume-kit"
            className="inline-flex items-center justify-center border border-white/10 hover:bg-white/5 rounded-lg px-8 py-3.5 font-semibold text-base transition-all">
            Get Free Resume Kit
          </Link>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-indigo-400" />
              </div>
              <div className="text-left">
                <div className="font-bold text-lg">{value}</div>
                <div className="text-xs text-muted-foreground">{label}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
