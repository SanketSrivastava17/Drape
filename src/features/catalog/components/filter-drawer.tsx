"use client";

import { Dialog } from "@base-ui/react/dialog";
import { SlidersHorizontal, X } from "lucide-react";
import { Button, buttonStyles } from "@/components/ui/button";
import { countFilters, type FilterOptions, type Filters } from "../filters";
import { FilterFields } from "./filter-fields";

type Props = { filters: Filters; options: FilterOptions; results: number };

/** On phones and tablets the filters slide up from the bottom. */
export function FilterDrawer({ filters, options, results }: Props) {
  const count = countFilters(filters);

  return (
    <Dialog.Root>
      <Dialog.Trigger className={buttonStyles({ variant: "outline", className: "lg:hidden" })}>
        <SlidersHorizontal aria-hidden size={18} />
        Filters{count > 0 && ` (${count})`}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-indigo/50 transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0 lg:hidden" />
        <Dialog.Popup className="fixed inset-x-0 bottom-0 z-50 flex max-h-[85dvh] flex-col bg-cloth transition duration-300 ease-cloth data-ending-style:translate-y-full data-starting-style:translate-y-full lg:hidden">
          <div className="flex items-center justify-between px-gutter py-3">
            <Dialog.Title className="font-display text-title">Filters</Dialog.Title>
            <Dialog.Close aria-label="Close filters" className="-mr-2.5 grid size-11 place-items-center">
              <X aria-hidden size={24} />
            </Dialog.Close>
          </div>
          <div className="overflow-y-auto overscroll-contain px-gutter">
            <FilterFields filters={filters} options={options} />
          </div>
          <div className="border-t border-thread px-gutter py-3">
            <Dialog.Close render={<Button className="w-full" />}>
              Show {results} {results === 1 ? "product" : "products"}
            </Dialog.Close>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
