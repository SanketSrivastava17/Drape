import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { clearFilters, countFilters, type Filters, filtersHref, keepKnown } from "../filters";
import { getFilterOptions, getProducts } from "../queries";
import { ActiveFilters } from "./active-filters";
import { FilterDrawer } from "./filter-drawer";
import { FilterFields } from "./filter-fields";
import { ProductGrid } from "./product-grid";
import { SortSelect } from "./sort-select";

/** Filters, sorting and results. Used by the shop page and the search page. */
export async function Listing({ filters: requested, path }: { filters: Filters; path: string }) {
  const options = await getFilterOptions(requested.department);
  const filters = keepKnown(requested, options);
  const products = await getProducts(filters);
  const filtered = countFilters(filters) > 0;

  return (
    <div className="px-gutter pb-section lg:grid lg:grid-cols-[13rem_1fr] lg:items-start lg:gap-10">
      <aside aria-label="Filters" className="max-lg:hidden">
        <FilterFields filters={filters} options={options} />
      </aside>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5">
          <p role="status" className="max-sm:order-last max-sm:w-full">
            {products.length} {products.length === 1 ? "product" : "products"}
          </p>
          <FilterDrawer filters={filters} options={options} results={products.length} />
          <SortSelect filters={filters} />
        </div>
        <ActiveFilters filters={filters} path={path} />
        <ProductGrid
          products={products}
          empty={
            // The message has its own side spacing, so cancel the list's.
            <div className="-mx-gutter">
              <EmptyState
                title="No matches"
                message={
                  filtered
                    ? "Nothing fits all of these filters. Remove one and try again."
                    : "Try a simpler word, such as dress, shirt or saree."
                }
                action={
                  <Link
                    href={
                      filtered ? filtersHref(path, clearFilters(filters)) : "/products"
                    }
                    className={buttonStyles()}
                  >
                    {filtered ? "Clear filters" : "Shop everything"}
                  </Link>
                }
              />
            </div>
          }
        />
      </div>
    </div>
  );
}
