import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Listing } from "@/features/catalog/components/listing";
import { ProductGridSkeleton } from "@/features/catalog/components/product-grid";
import { parseFilters } from "@/features/catalog/parse-filters";
import { SearchBox } from "@/features/search/components/search-box";

export const metadata: Metadata = { title: "Search" };

type Props = PageProps<"/search">;

export default function SearchPage({ searchParams }: Props) {
  return (
    <>
      <h1 className="px-gutter pt-12 pb-5 font-display text-heading">Search</h1>
      <Suspense fallback={<Loading />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </>
  );
}

function Loading() {
  return (
    <div className="px-gutter pb-section">
      <Skeleton className="mb-8 h-14 max-w-xl" />
      <ProductGridSkeleton />
    </div>
  );
}

async function Results({ searchParams }: Pick<Props, "searchParams">) {
  const filters = parseFilters(await searchParams);

  return (
    <>
      <div className="px-gutter pb-8">
        <SearchBox filters={filters} />
      </div>
      <Listing filters={filters} path="/search" />
    </>
  );
}
