"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import ProductCard from "@/components/shared/ProductCard";
import { featuredProducts } from "@/lib/products";

export default function Products() {
  return (
    <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <Badge variant="outline" className="mb-4 border-violet-500/30 text-violet-400 bg-violet-500/10">
          Digital Products
        </Badge>
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
          Tools that <span className="gradient-text">actually work</span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Curated, premium-quality digital products — not generic filler.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuredProducts.map((product, i) => (
          <motion.div key={product.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link href="/products" className="inline-flex items-center gap-2 border border-white/10 hover:bg-white/5 rounded-lg px-6 py-2.5 text-sm font-medium transition-all">
          View All Products <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
