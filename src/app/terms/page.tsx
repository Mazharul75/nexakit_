import { Metadata } from "next";
export const metadata: Metadata = { title: "Terms of Service" };
export default function TermsPage() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 max-w-3xl mx-auto">
      <h1 className="text-4xl font-extrabold mb-8">Terms of Service</h1>
      <div className="glass rounded-2xl p-8 space-y-6 text-sm text-muted-foreground leading-relaxed">
        <p>Last updated: January 2025</p>
        <section><h2 className="text-foreground font-semibold text-base mb-2">License</h2><p>All products come with a personal and commercial use license. You may use them in client projects and commercial work. You may not resell the raw templates themselves.</p></section>
        <section><h2 className="text-foreground font-semibold text-base mb-2">Refund Policy</h2><p>We offer a 7-day money-back guarantee on all paid products. Email support@nexakit.com within 7 days of purchase.</p></section>
        <section><h2 className="text-foreground font-semibold text-base mb-2">Disclaimer</h2><p>Products are provided as-is. Results vary based on individual effort and application. NexaKit is not responsible for specific outcomes.</p></section>
        <section><h2 className="text-foreground font-semibold text-base mb-2">Contact</h2><p>support@nexakit.com</p></section>
      </div>
    </div>
  );
}
