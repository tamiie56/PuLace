import { Suspense } from "react";
import PageShell from "@/components/PageShell";
import ProductsView from "@/components/ProductsView";

export const metadata = { title: "All Products — PuLace Sneakers" };

export default function ProductsPage() {
  return (
    <PageShell>
      <Suspense fallback={<div className="py-32 text-center text-sm text-neutral-500">Loading…</div>}>
        <ProductsView />
      </Suspense>
    </PageShell>
  );
}
