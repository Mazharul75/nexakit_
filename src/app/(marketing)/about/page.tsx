import { Metadata } from "next";
import Link from "next/link";
import { Zap, Target, Heart, Globe } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "The story behind NexaKit — AI tools and templates built for students and developers globally.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center mx-auto mb-6">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Built by builders, <span className="gradient-text">for builders</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            NexaKit was born from a simple frustration: too many "premium" digital products are overpriced, outdated, and built without understanding what students and developers actually need.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
          {[
            { icon: Target, title: "Our Mission", text: "Make premium AI tools and templates accessible to every student and developer — regardless of where they are or what budget they have.", color: "#6366F1" },
            { icon: Heart, title: "Our Values", text: "Quality over quantity. Real utility over marketing fluff. Honest pricing. Lifetime updates because tools evolve.", color: "#EC4899" },
            { icon: Globe, title: "Global First", text: "We build for the world. Our products work for developers in Bangladesh, Nigeria, India, the Philippines, and everywhere in between.", color: "#10B981" },
            { icon: Zap, title: "AI Native", text: "Every product is built with AI workflows in mind. We don't retrofit AI into old content — we design around it from day one.", color: "#F59E0B" },
          ].map(({ icon: Icon, title, text, color }) => (
            <div key={title} className="glass rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: color + "20" }}>
                <Icon className="w-6 h-6" style={{ color }} />
              </div>
              <h3 className="font-bold text-lg mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <div className="glass rounded-2xl p-8 sm:p-12 text-center glow-border">
          <h2 className="text-2xl font-extrabold mb-3">Ready to get started?</h2>
          <p className="text-muted-foreground mb-6">Start with a free resume kit. No email required.</p>
          <Link href="/products/free-resume-kit"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-8 py-3 font-semibold transition-colors">
            Get Free Kit →
          </Link>
        </div>
      </div>
    </div>
  );
}
