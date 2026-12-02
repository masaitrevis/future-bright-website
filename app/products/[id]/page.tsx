import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { query, initDb } from "@/db/client";
import ProductDetail from "./ProductDetail";

// Product pages are DB-backed — render fresh on every request.
export const dynamic = "force-dynamic";

interface Product {
  id: number;
  title: string;
  author: string | null;
  description: string | null;
  price: number;
  cover_image: string | null;
  category: string;
}

const SITE_URL = "https://www.fbrightventures.co.ke";

async function getProduct(id: string): Promise<Product | null> {
  const numericId = parseInt(id, 10);
  if (isNaN(numericId)) return null;
  try {
    await initDb();
    const res = await query(
      "SELECT id, title, author, description, price, cover_image, category FROM products WHERE id = $1 AND status = 'active'",
      [numericId]
    );
    if (res.rows.length === 0) return null;
    const row = res.rows[0] as Omit<Product, "price"> & { price: number | string };
    // node-postgres serializes DECIMAL as a string — normalize.
    return { ...row, price: Number(row.price) || 0 };
  } catch (e) {
    console.error("[product] DB error:", e instanceof Error ? e.message : "unknown");
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const product = await getProduct(params.id);
  if (!product) {
    return { title: "Product Not Found", robots: { index: false } };
  }
  const description =
    (product.description ?? "").slice(0, 160) ||
    `${product.title} — available from Future Bright Ventures Ltd.`;
  return {
    title: product.title,
    description,
    alternates: { canonical: `/products/${product.id}` },
    openGraph: {
      title: product.title,
      description,
      url: `/products/${product.id}`,
      type: "website",
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: product.title,
      description,
      images: ["/og-image.png"],
    },
  };
}

export default async function Page({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id);
  if (!product) notFound();

  // JSON-LD structured data: Book when an author is present, Product otherwise.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": product.author ? "Book" : "Product",
    name: product.title,
    ...(product.author
      ? { author: { "@type": "Person", name: product.author } }
      : {}),
    description: product.description ?? undefined,
    offers: {
      "@type": "Offer",
      price: Number(product.price),
      priceCurrency: "KES",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/products/${product.id}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetail id={params.id} initialProduct={product} />
    </>
  );
}
