import { X } from "lucide-react";
import Link from "next/link";
import { clearFilters, countFilters, type Filters, filtersHref, listKeys, priceBands } from "../filters";

/** The chosen filters as tags. Each is a link to the same page without that choice. */
export function ActiveFilters({ filters, path }: { filters: Filters; path: string }) {
  if (countFilters(filters) === 0) return null;

  const tags = listKeys.flatMap((key) =>
    filters[key].map((value) => ({
      label: key === "size" ? `Size ${value}` : value,
      without: { ...filters, [key]: filters[key].filter((v) => v !== value) },
    })),
  );
  if (filters.price) {
    tags.push({ label: priceBands[filters.price].label, without: { ...filters, price: undefined } });
  }

  const linkProps = { scroll: false, transitionTypes: ["filter"] };

  return (
    <ul aria-label="Chosen filters" className="flex flex-wrap items-center gap-2 pb-5">
      {tags.map((tag) => (
        <li key={tag.label}>
          <Link
            {...linkProps}
            href={filtersHref(path, tag.without)}
            className="flex min-h-10 items-center gap-2 rounded-tag bg-white px-3 hover:bg-indigo hover:text-white"
          >
            <span className="sr-only">Remove filter </span>
            {tag.label}
            <X aria-hidden size={16} />
          </Link>
        </li>
      ))}
      <li>
        <Link
          {...linkProps}
          href={filtersHref(path, clearFilters(filters))}
          className="inline-block px-2 py-2 font-semibold underline underline-offset-4"
        >
          Clear all
        </Link>
      </li>
    </ul>
  );
}
