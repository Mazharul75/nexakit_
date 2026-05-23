import { Shield, CreditCard, RefreshCw, Headphones } from "lucide-react";

const trust = [
  { icon: Shield, label: "SSL Secured" },
  { icon: CreditCard, label: "Secure Payments" },
  { icon: RefreshCw, label: "7-Day Refund" },
  { icon: Headphones, label: "Email Support" },
];

export default function TrustBar() {
  return (
    <div className="border-y border-white/5 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
          {trust.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-sm text-muted-foreground">
              <Icon className="w-4 h-4 text-indigo-400" />
              {label}
            </div>
          ))}
          <div className="text-sm text-muted-foreground">🔒 Powered by Gumroad &amp; Stripe</div>
        </div>
      </div>
    </div>
  );
}
