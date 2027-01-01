import type { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Stitch } from "@/components/ui/stitch";

/** The layout of every account page: an indigo label beside the content. */
export function AuthShell({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="grid px-gutter pt-6 pb-section md:grid-cols-2 md:gap-12 md:pt-12">
      <div className="rounded-tag bg-indigo p-6 text-white md:p-10">
        <h1 className="font-display text-heading">{title}</h1>
        <Stitch className="my-4 text-marigold" />
        <p className="max-w-sm text-lg">{intro}</p>
      </div>
      <div className="w-full max-w-md pt-8 md:pt-0">{children}</div>
    </div>
  );
}

export function FormSkeleton({ fields = 2 }: { fields?: number }) {
  return (
    <div className="grid gap-5">
      {Array.from({ length: fields }, (_, index) => (
        <Skeleton key={index} className="h-19" />
      ))}
      <Skeleton className="h-12" />
    </div>
  );
}
