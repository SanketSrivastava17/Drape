"use client";

import { Search } from "lucide-react";
import { type FormEvent, useEffect, useRef } from "react";
import { useFilterNavigation } from "@/features/catalog/components/use-filter-navigation";
import type { Filters } from "@/features/catalog/filters";

/** Searches after you pause typing, so the database isn't asked for every letter. */
export function SearchBox({ filters }: { filters: Filters }) {
  const { update, pending } = useFilterNavigation(filters);
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Keep the box in step with the address (Back button), but never overwrite live typing.
  useEffect(() => {
    if (input.current && document.activeElement !== input.current) input.current.value = filters.q;
  }, [filters.q]);

  // Leaving the page cancels a search that is still waiting.
  useEffect(() => () => clearTimeout(timer.current), []);

  function search(text: string, wait: number) {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => update({ ...filters, q: text.trim() }), wait);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    search(input.current?.value ?? "", 0);
  }

  return (
    // action and name let the form work even before JavaScript has loaded.
    <form role="search" action="/search" onSubmit={submit} className="relative max-w-xl">
      <Search aria-hidden size={20} className="absolute top-1/2 left-4 -translate-y-1/2 text-slate" />
      <input
        ref={input}
        type="search"
        name="q"
        aria-label="Search products"
        aria-busy={pending}
        placeholder="Try “red dress” or “saree”"
        defaultValue={filters.q}
        autoFocus={!filters.q}
        maxLength={60}
        enterKeyHint="search"
        onChange={(event) => search(event.target.value, 350)}
        className="min-h-14 w-full rounded-tag border border-slate bg-white pr-4 pl-12 text-lg"
      />
    </form>
  );
}
