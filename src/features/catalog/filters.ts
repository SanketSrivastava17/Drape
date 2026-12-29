// The filter choices and how they are written into the address.
// Used by both server and browser, so it imports nothing heavy.

export const sortOptions = {
  newest: "Newest",
  "price-low": "Price: low to high",
  "price-high": "Price: high to low",
  discount: "Biggest discount",
} as const;
export type Sort = keyof typeof sortOptions;

/** Price ranges in paise. `max` is not included in the range. */
export const priceBands = {
  "under-1500": { label: "Under ₹1,500", min: 0, max: 150000 },
  "1500-3000": { label: "₹1,500 to ₹2,999", min: 150000, max: 300000 },
  "3000-5000": { label: "₹3,000 to ₹4,999", min: 300000, max: 500000 },
  "over-5000": { label: "₹5,000 and above", min: 500000, max: null },
} as const;
export type PriceBand = keyof typeof priceBands;

export type Filters = {
  q: string;
  department?: "women" | "men";
  category: string[];
  size: string[];
  colour: string[];
  price?: PriceBand;
  sort: Sort;
};

export type FilterOptions = { category: string[]; size: string[]; colour: string[] };

export const listKeys = ["category", "size", "colour"] as const;

/** Turns filters back into an address, such as /products?colour=Red&sort=price-low */
export function filtersHref(path: string, filters: Filters) {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.department) params.set("department", filters.department);
  for (const key of listKeys) {
    for (const value of filters[key]) params.append(key, value);
  }
  if (filters.price) params.set("price", filters.price);
  if (filters.sort !== "newest") params.set("sort", filters.sort);
  const query = params.toString();
  return query ? `${path}?${query}` : path;
}

export function countFilters(filters: Filters) {
  return listKeys.reduce((sum, key) => sum + filters[key].length, filters.price ? 1 : 0);
}

export function clearFilters(filters: Filters): Filters {
  return { ...filters, category: [], size: [], colour: [], price: undefined };
}

/** Drops choices that don't exist, for example a colour typed into the address by hand. */
export function keepKnown(filters: Filters, options: FilterOptions): Filters {
  return {
    ...filters,
    category: filters.category.filter((v) => options.category.includes(v)),
    size: filters.size.filter((v) => options.size.includes(v)),
    colour: filters.colour.filter((v) => options.colour.includes(v)),
  };
}

const letters = ["XS", "S", "M", "L", "XL", "XXL"];

// Letter sizes first, then waist numbers, then shoe sizes, then free size.
function sizeRank(size: string) {
  if (letters.includes(size)) return letters.indexOf(size);
  if (/^\d+$/.test(size)) return 100 + Number(size);
  if (size.startsWith("UK ")) return 200 + Number(size.slice(3));
  return 1000;
}

export function sortSizes(sizes: string[]) {
  return [...sizes].sort((a, b) => sizeRank(a) - sizeRank(b));
}

/** Turns what someone typed into a safe database search. The `:*` matches word beginnings. */
export function toSearchQuery(text: string) {
  return (text.match(/[\p{L}\p{N}]+/gu) ?? []).map((word) => `${word}:*`).join(" & ");
}
