import { BlogPost } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    slug: "best-ai-prompts-for-coding-2025",
    title: "Best AI Prompts for Coding in 2025",
    excerpt: "Stop getting mediocre AI output. These prompt structures reliably produce production-quality code from ChatGPT and Claude.",
    date: "2025-05-01",
    category: "AI Tools",
    readTime: "6 min read",
    emoji: "⚡",
  },
  {
    slug: "ats-resume-guide-for-developers",
    title: "The ATS Resume Guide for Developers",
    excerpt: "Most developer resumes get filtered out by automated systems before a human even sees them. Here's how to fix that.",
    date: "2025-04-20",
    category: "Resume",
    readTime: "8 min read",
    emoji: "📄",
  },
  {
    slug: "github-portfolio-that-gets-interviews",
    title: "How to Build a GitHub Portfolio That Gets Interviews",
    excerpt: "Your GitHub is your developer portfolio. Most people waste it. Here's how to make yours stand out.",
    date: "2025-04-10",
    category: "Developer",
    readTime: "7 min read",
    emoji: "💻",
  },
  {
    slug: "notion-setup-cs-students",
    title: "The Ultimate Notion Setup for CS Students",
    excerpt: "How to replace your scattered notes, todos, and project trackers with one clean Notion workspace.",
    date: "2025-03-28",
    category: "Productivity",
    readTime: "5 min read",
    emoji: "📚",
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
