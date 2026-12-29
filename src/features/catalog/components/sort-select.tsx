"use client";

import { type Filters, type Sort, sortOptions } from "../filters";
import { useFilterNavigation } from "./use-filter-navigation";

export function SortSelect({ filters }: { filters: Filters }) {
  const { shown, update } = useFilterNavigation(filters);

  return (
    <label className="flex items-center gap-2">
      <span className="max-sm:sr-only">Sort by</span>
      <select
        value={shown.sort}
        onChange={(event) => update({ ...shown, sort: event.target.value as Sort })}
        className="min-h-12 rounded-tag border border-slate bg-white px-3"
      >
        {Object.entries(sortOptions).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}
