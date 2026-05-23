import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
import { BlogPost } from "@/types";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`}>
      <div className="group glass rounded-2xl p-6 hover:glow-border transition-all duration-300 cursor-pointer h-full flex flex-col">
        <div className="text-3xl mb-4">{post.emoji}</div>
        <Badge variant="outline" className="border-white/10 text-xs w-fit mb-3">{post.category}</Badge>
        <h3 className="font-bold text-lg mb-2 group-hover:text-indigo-400 transition-colors leading-tight">
          {post.title}
        </h3>
        <p className="text-sm text-muted-foreground flex-1 leading-relaxed mb-4">{post.excerpt}</p>
        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-auto">
          <Clock className="w-3.5 h-3.5" />
          {post.readTime}
        </div>
      </div>
    </Link>
  );
}
