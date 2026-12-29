"use client";

import { usePathname, useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";
import { type Filters, filtersHref } from "../filters";

/** Changes filters by changing the address. The controls update at once, before the server replies. */
export function useFilterNavigation(filters: Filters) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const [shown, setShown] = useOptimistic(filters);

  function update(next: Filters) {
    startTransition(() => {
      setShown(next);
      // "filter" tells the layout not to fade the whole page for this change.
      router.replace(filtersHref(pathname, next), { scroll: false, transitionTypes: ["filter"] });
    });
  }

  return { shown, pending, update };
}
