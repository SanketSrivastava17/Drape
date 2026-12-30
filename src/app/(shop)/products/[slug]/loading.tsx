import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div role="status" aria-label="Loading product" className="grid gap-8 px-gutter pt-8 pb-section lg:grid-cols-[1.7fr_1fr]">
      <div className="grid gap-3 md:grid-cols-2">
        <Skeleton className="aspect-3/4" />
        <Skeleton className="aspect-3/4 max-md:hidden" />
      </div>
      <div className="grid content-start gap-4">
        <Skeleton className="h-12 w-3/4" />
        <Skeleton className="h-7 w-1/3" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    </div>
  );
}
