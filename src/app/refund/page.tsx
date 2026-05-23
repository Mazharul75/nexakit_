import { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Refund Policy" };
export default function RefundPage() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 max-w-3xl mx-auto">
      <h1 className="text-4xl font-extrabold mb-8">Refund Policy</h1>
      <div className="glass rounded-2xl p-8 space-y-6 text-sm text-muted-foreground leading-relaxed">
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-emerald-400 font-medium">7-day money-back guarantee on all paid products, no questions asked.</div>
        <section><h2 className="text-foreground font-semibold text-base mb-2">How to Request a Refund</h2><p>Email support@nexakit.com within 7 days of purchase with your order number. We process refunds within 1-3 business days.</p></section>
        <p>Questions? <Link href="/contact" className="text-indigo-400 hover:underline">Contact us</Link></p>
      </div>
    </div>
  );
}
