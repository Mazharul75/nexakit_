import { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy" };
export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 max-w-3xl mx-auto">
      <h1 className="text-4xl font-extrabold mb-8">Privacy Policy</h1>
      <div className="glass rounded-2xl p-8 space-y-6 text-sm text-muted-foreground leading-relaxed">
        <p>Last updated: January 2025</p>
        <section><h2 className="text-foreground font-semibold text-base mb-2">Information We Collect</h2><p>We collect email addresses when you sign up for our newsletter or purchase a product. We use this information to deliver your products and send relevant updates.</p></section>
        <section><h2 className="text-foreground font-semibold text-base mb-2">How We Use Your Information</h2><p>Your email is used to deliver purchased products, send newsletter updates (if subscribed), and provide customer support. We never sell your data to third parties.</p></section>
        <section><h2 className="text-foreground font-semibold text-base mb-2">Third-Party Services</h2><p>We use Gumroad for payment processing, ConvertKit for email marketing, and Vercel for hosting. Each has their own privacy policy.</p></section>
        <section><h2 className="text-foreground font-semibold text-base mb-2">Contact</h2><p>For privacy concerns, email support@nexakit.com</p></section>
      </div>
    </div>
  );
}
