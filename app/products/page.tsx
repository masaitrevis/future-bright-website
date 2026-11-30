import Link from "next/link";
import { Package, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { query, initDb } from "@/db/client";

// Catalog is DB-backed — always render fresh, never statically prerender.
export const dynamic = "force-dynamic";

interface Product {
  id: number;
  title: string;
  author: string | null;
  description: string | null;
  price: number | string;
  cover_image: string | null;
  category: string;
}

export const metadata: Metadata = {
  title: "Products & Services",
  description:
    "Discover the curated range of books, courses, consultancy and services from Future Bright Ventures Ltd, Nairobi, Kenya.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Products & Services | Future Bright Ventures Ltd",
    description:
      "Discover the curated range of books, courses, consultancy and services from Future Bright Ventures Ltd.",
    url: "/products",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

async function getProducts(): Promise<{ products: Product[]; error: boolean }> {
  try {
    await initDb();
    const res = await query(
      "SELECT id, title, author, description, price, cover_image, category FROM products WHERE status = 'active' ORDER BY created_at DESC"
    );
    // node-postgres serializes DECIMAL as a string — normalize to a number
    // so price formatting never crashes on a live catalog.
    return {
      products: (res.rows as Product[]).map((p) => ({ ...p, price: Number(p.price) || 0 })),
      error: false,
    };
  } catch (e) {
    console.error("[products] DB error:", e instanceof Error ? e.message : "unknown");
    return { products: [], error: true };
  }
}

export default async function ProductsPage() {
  const { products, error } = await getProducts();

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-navy-900">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/products-hero.jpg"
            alt="Books"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/80 to-navy-900" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold-400 text-sm uppercase tracking-[0.25em] font-semibold mb-3">
            Our Collection
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4">
            Products & Services
          </h1>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Discover our curated range of services, courses, books, and consultancy offerings.
          </p>
          <a href="https://selar.com/m/bright-academy1" className="inline-flex items-center gap-2 text-gold-600 hover:text-gold-700 font-semibold">
            Access our books via this link <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {error && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 mb-8 text-center max-w-lg mx-auto">
              <p className="text-amber-800 font-semibold mb-2">⚠️ Backend Not Connected</p>
              <p className="text-amber-700 text-sm mb-3">
                The products service is currently unavailable.
              </p>
              <p className="text-amber-600 text-sm mt-3">
                Please try again shortly.
              </p>
            </div>
          )}

          {products.length === 0 && !error && (
            <div className="text-center py-20">
              <Package size={48} className="text-navy-300 mx-auto mb-4" />
              <h3 className="font-display text-xl font-semibold text-navy-700 mb-2">
                No products available yet
              </h3>
              <p className="text-navy-500 mb-4">
                Check back soon for our upcoming offerings.
              </p>
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 text-gold-600 hover:text-gold-700 font-semibold"
              >
                Add products in admin <ArrowRight size={16} />
              </Link>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="group bg-white border border-navy-100 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="aspect-[3/4] bg-navy-50 relative overflow-hidden">
                  {product.cover_image ? (
                    <img
                      src={product.cover_image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-navy-100">
                      <Package size={48} className="text-navy-300" />
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <p className="text-xs text-gold-600 uppercase tracking-wider font-semibold mb-2">
                    {product.category}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-navy-900 mb-1">
                    {product.title}
                  </h3>
                  {product.author && (
                    <p className="text-sm text-navy-500 mb-3">{product.author}</p>
                  )}
                  <p className="text-sm text-navy-600 line-clamp-2 mb-4">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-navy-900">
                      KES {Number(product.price).toLocaleString()}
                    </span>
                    <Link
                      href={`/products/${product.id}`}
                      className="inline-flex items-center gap-2 bg-navy-800 hover:bg-navy-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                    >
                      Buy Now
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
