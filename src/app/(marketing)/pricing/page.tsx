import { Metadata } from "next";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing for all NexaKit products. Start free, upgrade when ready.",
};

const bundles = [
  {
    name: "Starter",
    price: 0,
    description: "Get started with the essentials — free forever.",
    badge: null,
    features: ["Free Resume Starter Kit", "1 README template", "Newsletter access", "Community access"],
    cta: "Get Free Kit",
    href: "https://nexakit.gumroad.com/l/free-resume",
    highlight: false,
  },
  {
    name: "Builder",
    price: 49,
    originalPrice: 99,
    description: "Everything a serious student or developer needs.",
    badge: "Most Popular",
    features: [
      "Developer AI Prompt Pack ($19)",
      "Resume Pro System ($24)",
      "GitHub Portfolio Kit ($14)",
      "Student Productivity Kit ($19)",
      "Lifetime updates on all 4",
      "Priority email support",
      "Future product discounts",
    ],
    cta: "Get Builder Bundle",
    href: "https://nexakit.gumroad.com/l/builder-bundle",
    highlight: true,
  },
  {
    name: "Pro",
    price: 79,
    originalPrice: 169,
    description: "The complete NexaKit ecosystem — every product included.",
    badge: "Best Value",
    features: [
      "Everything in Builder",
      "Freelance Launch Kit ($29)",
      "All future products (1 year)",
      "Async resume review",
      "Early beta access",
      "Priority support",
      "Referral program access",
    ],
    cta: "Get Pro Bundle",
    href: "https://nexakit.gumroad.com/l/pro-bundle",
    highlight: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Simple, <span className="gradient-text">honest pricing</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Start free. Upgrade when you&apos;re ready. No subscriptions — own it forever.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {bundles.map((bundle) => (
            <div key={bundle.name}
              className={`glass rounded-2xl p-8 flex flex-col ${bundle.highlight ? "glow-border" : ""}`}>
              {bundle.badge && (
                <Badge className="w-fit mb-4 bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                  {bundle.badge}
                </Badge>
              )}
              <h3 className="text-xl font-bold mb-1">{bundle.name}</h3>
              <p className="text-sm text-muted-foreground mb-6">{bundle.description}</p>
              <div className="flex items-end gap-2 mb-8">
                {bundle.originalPrice && (
                  <span className="text-2xl text-muted-foreground line-through">${bundle.originalPrice}</span>
                )}
                <span className="text-4xl font-extrabold">
                  {bundle.price === 0 ? "Free" : `$${bundle.price}`}
                </span>
                <span className="text-muted-foreground pb-1">one-time</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {bundle.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a href={bundle.href} target="_blank" rel="noopener noreferrer"
                className={`flex items-center justify-center rounded-lg py-3 font-semibold text-sm transition-colors ${bundle.highlight ? "bg-indigo-600 hover:bg-indigo-700 text-white" : "border border-white/10 hover:bg-white/5"}`}>
                {bundle.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground">
          All paid products include a 7-day money-back guarantee. Questions?{" "}
          <Link href="/contact" className="text-indigo-400 hover:underline">Contact us</Link>
        </p>
      </div>
    </div>
  );
}
