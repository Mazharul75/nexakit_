export interface Product {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  originalPrice?: number;
  category: string;
  emoji: string;
  color: string;
  downloads: string;
  isNew?: boolean;
  isFree?: boolean;
  features: string[];
  gumroadUrl: string;
  includes: string[];
  rating: number;
}

export const allProducts: Product[] = [
  {
    slug: "developer-ai-prompt-pack",
    name: "Developer AI Prompt Pack",
    description: "500+ battle-tested AI prompts for coding, debugging, code review, and documentation.",
    longDescription: "Stop wasting time crafting prompts from scratch. This pack contains 500+ prompts organized by use case — code generation, debugging, refactoring, documentation, interview prep, and more. Every prompt has been tested with ChatGPT and Claude to ensure reliable, high-quality output.",
    price: 19,
    originalPrice: 39,
    category: "AI Prompts",
    emoji: "⚡",
    color: "#6366F1",
    downloads: "847",
    isNew: false,
    features: ["500+ prompts", "6 categories", "ChatGPT & Claude ready", "Lifetime updates"],
    gumroadUrl: "https://nexakit.gumroad.com/l/dev-ai-prompts",
    includes: ["500+ prompt library (PDF + Notion)", "6 category breakdown", "Quick reference card", "Lifetime update emails"],
    rating: 4.9,
  },
  {
    slug: "resume-pro-system",
    name: "Resume Pro System",
    description: "ATS-optimized resume templates + LinkedIn optimization guide + cover letter system.",
    longDescription: "A complete system for landing interviews — not just a template. Includes 5 clean resume designs, an ATS keyword optimization guide, LinkedIn profile checklist, and a cover letter framework that gets responses.",
    price: 24,
    originalPrice: 49,
    category: "Resume",
    emoji: "📄",
    color: "#8B5CF6",
    downloads: "1,203",
    isNew: false,
    features: ["5 resume templates", "ATS optimizer guide", "LinkedIn checklist", "Cover letter system"],
    gumroadUrl: "https://nexakit.gumroad.com/l/resume-pro",
    includes: ["5 resume templates (PDF + DOCX)", "ATS optimization guide", "Cover letter templates (3 styles)", "LinkedIn profile checklist"],
    rating: 4.9,
  },
  {
    slug: "github-portfolio-kit",
    name: "GitHub Portfolio Kit",
    description: "Premium README templates, portfolio repo structure, and GitHub profile optimization guide.",
    longDescription: "Turn your GitHub into a recruiter magnet. Includes 10+ README templates, a portfolio repository structure guide, GitHub profile README, and GitHub Actions workflows. Used by developers who land jobs at top companies.",
    price: 14,
    originalPrice: 29,
    category: "Developer",
    emoji: "💻",
    color: "#06B6D4",
    downloads: "634",
    isNew: false,
    features: ["10+ README templates", "Profile README", "GitHub Actions", "Portfolio structure"],
    gumroadUrl: "https://nexakit.gumroad.com/l/github-kit",
    includes: ["10 README templates (Markdown)", "Profile README template", "GitHub Actions workflows", "Portfolio setup guide"],
    rating: 4.8,
  },
  {
    slug: "student-productivity-kit",
    name: "Student Productivity Kit",
    description: "Complete Notion workspace + AI study system + exam prep framework for CS students.",
    longDescription: "The ultimate academic OS for CS students. Notion templates for every subject, AI-powered study techniques, and a full exam preparation system. Replaces 6+ apps and keeps everything in one place.",
    price: 19,
    originalPrice: 39,
    category: "Productivity",
    emoji: "📚",
    color: "#10B981",
    downloads: "521",
    isNew: true,
    features: ["Notion OS template", "AI study system", "Exam prep kit", "Project tracker"],
    gumroadUrl: "https://nexakit.gumroad.com/l/student-kit",
    includes: ["Notion workspace (10 templates)", "AI study guide PDF", "Exam prep framework", "Daily planner template"],
    rating: 4.9,
  },
  {
    slug: "freelance-launch-kit",
    name: "Freelance Launch Kit",
    description: "Everything you need to start freelancing as a developer — proposals, contracts, pricing guide.",
    longDescription: "Go from student to freelancer in a weekend. Includes client proposal templates, a contract template, pricing calculators, and an Upwork/Fiverr profile optimization guide. Real templates used by working freelancers.",
    price: 29,
    originalPrice: 59,
    category: "Freelance",
    emoji: "🚀",
    color: "#F59E0B",
    downloads: "389",
    isNew: true,
    features: ["5 proposal templates", "Contract template", "Pricing guide", "Platform profiles"],
    gumroadUrl: "https://nexakit.gumroad.com/l/freelance-kit",
    includes: ["5 client proposal templates", "Freelance contract template", "Rate pricing calculator", "Upwork & Fiverr profile guides"],
    rating: 4.8,
  },
  {
    slug: "free-resume-kit",
    name: "Free Resume Starter Kit",
    description: "Get started with a clean, ATS-friendly resume template — completely free.",
    longDescription: "A professional, ATS-optimized resume template to kickstart your job search. Clean, modern design that passes automated screening systems. Used by over 3,000 students globally.",
    price: 0,
    category: "Free",
    emoji: "🎁",
    color: "#EC4899",
    downloads: "3,102",
    isFree: true,
    features: ["1 resume template", "ATS-optimized", "Formatting guide", "Instant download"],
    gumroadUrl: "https://nexakit.gumroad.com/l/free-resume",
    includes: ["Resume template (PDF + DOCX)", "ATS tips guide (5 pages)", "Quick formatting checklist"],
    rating: 4.7,
  },
];

export const featuredProducts = allProducts.slice(0, 6);

export function getProductBySlug(slug: string): Product | undefined {
  return allProducts.find((p) => p.slug === slug);
}
