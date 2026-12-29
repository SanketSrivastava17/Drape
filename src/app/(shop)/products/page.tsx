import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Listing } from "@/features/catalog/components/listing";
import { ProductGridSkeleton } from "@/features/catalog/components/product-grid";
import { parseFilters } from "@/features/catalog/parse-filters";

export const metadata: Metadata = { title: "Shop" };

const titles = { women: "Women", men: "Men", all: "Everything" };

type Props = PageProps<"/products">;

export default function ProductsPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<Loading />}>
      <Products searchParams={searchParams} />
    </Suspense>
  );
}

// Same spacing as the real page, so nothing jumps when products arrive.
function Loading() {
  return (
    <>
      <div className="px-gutter pt-12 pb-8 text-heading">
        <Skeleton className="h-[1lh] w-48" />
      </div>
      <ProductGridSkeleton className="px-gutter pb-section" />
    </>
  );
}

async function Products({ searchParams }: Pick<Props, "searchParams">) {
  // Anyone can type anything into an address, so it is checked first.
  const filters = parseFilters(await searchParams);

  return (
    <>
      <h1 className="px-gutter pt-12 pb-8 font-display text-heading">
        {titles[filters.department ?? "all"]}
      </h1>
      <Listing filters={filters} path="/products" />
    </>
  );
}
