import type { ReactNode } from "react";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import type { ProductSummary } from "../types";
import { ProductCard } from "./product-card";

const grid = "grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-5 xl:grid-cols-4";

type GridProps = {
  products: ProductSummary[];
  /** Shown instead of the grid when there is nothing to list. */
  empty?: ReactNode;
  className?: string;
};

export function ProductGrid({ products, empty, className = "" }: GridProps) {
  if (products.length === 0) {
    return empty ?? <EmptyState title="Nothing here yet" message="This collection is empty for now." />;
  }
  return (
    <ul className={`${grid} ${className}`}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}

export function ProductGridSkeleton({ className = "" }: { className?: string }) {
  return (
    <div role="status" aria-label="Loading products" className={`${grid} ${className}`}>
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i}>
          <Skeleton className="aspect-3/4" />
          <Skeleton className="mt-3 h-5 w-1/3" />
          <Skeleton className="mt-1 h-5 w-3/4" />
          <Skeleton className="mt-1 h-5 w-1/2" />
        </div>
      ))}
    </div>
  );
}
