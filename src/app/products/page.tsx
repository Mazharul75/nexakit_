import { Metadata } from "next";
import Link from "next/link";
import { allProducts } from "@/lib/products";
import { Badge } from "@/components/ui/badge";
import ProductCard from "@/components/shared/ProductCard";

export const metadata: Metadata = {
  title: "All Products",
  description: "Browse all AI tools, templates, and digital products from NexaKit.",
};

const categories = ["All", "AI Prompts", "Resume", "Developer", "Productivity", "Freelance", "Free"];

export default function ProductsPage({ searchParams }: { searchParams: { cat?: string } }) {
  const cat = searchParams.cat;
  const products = cat && cat !== "All" ? allProducts.filter((p) => p.category === cat) : allProducts;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            All <span className="gradient-text">Products</span>
          </h1>
          <p className="text-muted-foreground text-lg">{allProducts.length} premium digital products for builders</p>
        </div>

        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((c) => (
            <Link key={c} href={c === "All" ? "/products" : `/products?cat=${encodeURIComponent(c)}`}>
              <Badge variant={(!cat && c === "All") || cat === c ? "default" : "outline"}
                className="cursor-pointer px-4 py-1.5 text-sm">
                {c}
              </Badge>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
