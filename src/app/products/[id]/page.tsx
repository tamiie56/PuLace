import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import ProductDetail from "@/components/ProductDetail";
import { getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ id: String(p.id) }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const p = getProduct(Number(params.id));
  return { title: p ? `${p.name} — PuLace Sneakers` : "Product not found" };
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProduct(Number(params.id));
  if (!product) notFound();
  return (
    <PageShell>
      <ProductDetail product={product} />
    </PageShell>
  );
}
