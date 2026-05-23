import Link from "next/link";
import { Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`}>
      <div className="group glass rounded-2xl p-6 hover:glow-border transition-all duration-300 cursor-pointer h-full flex flex-col">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
          style={{ background: product.color + "20" }}
        >
          {product.emoji}
        </div>
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <Badge variant="secondary" className="text-xs">{product.category}</Badge>
          {product.isNew && (
            <Badge className="text-xs bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">New</Badge>
          )}
          {product.isFree && (
            <Badge className="text-xs bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">Free</Badge>
          )}
        </div>
        <h3 className="font-bold text-lg mb-2 group-hover:text-indigo-400 transition-colors leading-tight">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 flex-1 leading-relaxed">{product.description}</p>
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/5">
          <div className="flex items-center gap-2">
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
            )}
            <span className="font-bold text-lg">
              {product.price === 0 ? "Free" : `$${product.price}`}
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Download className="w-3.5 h-3.5" />
            {product.downloads}
          </div>
        </div>
      </div>
    </Link>
  );
}
