import { Metadata } from "next";
import { blogPosts } from "@/lib/blog";
import BlogCard from "@/components/shared/BlogCard";

export const metadata: Metadata = {
  title: "Blog",
  description: "AI tips, developer resources, resume guides, and productivity insights from the NexaKit team.",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            The <span className="gradient-text">NexaKit Blog</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            AI tips, resume guides, developer resources, and more — free, every week.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
