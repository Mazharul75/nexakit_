import Link from "next/link";
import { Zap, Twitter, Github, Youtube } from "lucide-react";

const footerLinks = {
  Products: [
    { label: "All Products", href: "/products" },
    { label: "AI Prompt Packs", href: "/products?cat=AI+Prompts" },
    { label: "Resume Systems", href: "/products?cat=Resume" },
    { label: "Dev Templates", href: "/products?cat=Developer" },
    { label: "Free Starter Kit", href: "/products/free-resume-kit" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Refund Policy", href: "/refund" },
  ],
};

const socials = [
  { icon: Twitter, href: "https://twitter.com/nexakit", label: "Twitter" },
  { icon: Github, href: "https://github.com/nexakit", label: "GitHub" },
  { icon: Youtube, href: "https://youtube.com/@nexakit", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0A0A0F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="gradient-text">NexaKit</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              AI tools, templates &amp; systems for the next generation of builders. Made for students. Built for the world.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map(({ icon: Icon, href, label }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-white/20 transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} NexaKit. All rights reserved.</p>
          <p className="text-sm text-muted-foreground">Made with ♥ for builders everywhere.</p>
        </div>
      </div>
    </footer>
  );
}
