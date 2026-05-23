import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { blogPosts, getBlogPostBySlug } from "@/lib/blog";
import { Badge } from "@/components/ui/badge";

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>
        <div className="text-4xl mb-6">{post.emoji}</div>
        <Badge variant="outline" className="border-white/10 mb-4">{post.category}</Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 leading-tight">{post.title}</h1>
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-10 pb-8 border-b border-white/5">
          <div className="flex items-center gap-1"><Clock className="w-4 h-4" />{post.readTime}</div>
          <span>{post.date}</span>
        </div>
        <div className="prose prose-invert prose-lg max-w-none">
          <p className="text-muted-foreground leading-relaxed text-lg mb-6">{post.excerpt}</p>
          <div className="glass rounded-2xl p-8 text-center">
            <p className="text-muted-foreground mb-4">Full blog content coming soon. In the meantime, grab a free resource:</p>
            <Link href="/products/free-resume-kit"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-6 py-2.5 font-medium text-sm transition-colors">
              Get Free Resume Kit →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
