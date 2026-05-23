import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { allProducts, getProductBySlug } from "@/lib/products";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Download, ArrowLeft, Star, Shield, RefreshCw, Zap } from "lucide-react";

export async function generateStaticParams() {
  return allProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return { title: product.name, description: product.description };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const relatedProducts = allProducts.filter((p) => p.slug !== product.slug && p.category === product.category).slice(0, 3);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <Link href="/products" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6" style={{ background: product.color + "20" }}>
              {product.emoji}
            </div>
            <Badge variant="secondary" className="mb-4">{product.category}</Badge>
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-4">{product.name}</h1>

            <div className="flex items-center gap-2 mb-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
              <span className="text-sm text-muted-foreground ml-1">4.9 · {product.downloads} downloads</span>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-8 text-base">{product.longDescription}</p>

            <h3 className="font-bold text-lg mb-4">What&apos;s included</h3>
            <ul className="space-y-3 mb-8">
              {product.includes.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm">
                  <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <h3 className="font-bold text-lg mb-4">Key features</h3>
            <div className="flex flex-wrap gap-2 mb-10">
              {product.features.map((f) => (
                <Badge key={f} variant="outline" className="border-white/10">{f}</Badge>
              ))}
            </div>

            {relatedProducts.length > 0 && (
              <>
                <h3 className="font-bold text-lg mb-4">You might also like</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedProducts.map((rp) => (
                    <Link key={rp.slug} href={`/products/${rp.slug}`}
                      className="glass rounded-xl p-4 hover:glow-border transition-all">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{rp.emoji}</span>
                        <div>
                          <div className="font-medium text-sm">{rp.name}</div>
                          <div className="text-xs text-muted-foreground">${rp.price}</div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="lg:col-span-2">
            <div className="glass rounded-2xl p-6 glow-border sticky top-24">
              <div className="flex items-end gap-3 mb-6">
                {product.originalPrice && (
                  <span className="text-2xl text-muted-foreground line-through">${product.originalPrice}</span>
                )}
                <span className="text-4xl font-extrabold">
                  {product.price === 0 ? "Free" : `$${product.price}`}
                </span>
                {product.originalPrice && (
                  <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 mb-1">
                    {Math.round((1 - product.price / product.originalPrice) * 100)}% off
                  </Badge>
                )}
              </div>

              <a href={product.gumroadUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg py-3.5 font-semibold text-base transition-colors mb-3">
                <Download className="w-4 h-4" />
                {product.price === 0 ? "Download Free" : "Buy Now — Instant Access"}
              </a>

              <p className="text-xs text-muted-foreground text-center mb-6">
                Secure checkout via Gumroad · Instant download
              </p>

              <div className="space-y-2.5 text-sm text-muted-foreground border-t border-white/5 pt-5">
                {[
                  [Zap, "Instant download after purchase"],
                  [RefreshCw, "Lifetime free updates"],
                  [Shield, "7-day money-back guarantee"],
                  [CheckCircle, "Personal + commercial use license"],
                ].map(([Icon, text]) => (
                  <div key={text as string} className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    {text as string}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
