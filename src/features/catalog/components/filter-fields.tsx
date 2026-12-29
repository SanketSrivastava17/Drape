"use client";

import { type ReactNode, useId } from "react";
import { type FilterOptions, type Filters, type PriceBand, priceBands } from "../filters";
import { useFilterNavigation } from "./use-filter-navigation";

const titles = { category: "Category", size: "Size", colour: "Colour" } as const;

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t-2 border-dashed border-thread pt-3 pb-5">
      <legend className="float-left w-full pb-1 font-semibold">{title}</legend>
      <div className="clear-left">{children}</div>
    </fieldset>
  );
}

export function FilterFields({ filters, options }: { filters: Filters; options: FilterOptions }) {
  const { shown, update } = useFilterNavigation(filters);
  const priceName = useId();

  function toggle(key: keyof FilterOptions, value: string) {
    const chosen = shown[key];
    const next = chosen.includes(value) ? chosen.filter((v) => v !== value) : [...chosen, value];
    update({ ...shown, [key]: next.sort() });
  }

  return (
    <div>
      {(["category", "size", "colour"] as const).map((key) => (
        <Group key={key} title={titles[key]}>
          <div className={key === "size" ? "flex flex-wrap gap-2 pt-1" : ""}>
            {options[key].map((value) =>
              key === "size" ? (
                <label
                  key={value}
                  className="grid min-h-11 min-w-11 cursor-pointer place-items-center rounded-tag border border-slate px-2 has-checked:border-indigo has-checked:bg-indigo has-checked:text-white has-focus-visible:outline-2"
                >
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={shown.size.includes(value)}
                    onChange={() => toggle("size", value)}
                  />
                  {value}
                </label>
              ) : (
                <label key={value} className="flex min-h-10 cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    className="size-4.5 accent-indigo"
                    checked={shown[key].includes(value)}
                    onChange={() => toggle(key, value)}
                  />
                  {value}
                </label>
              ),
            )}
          </div>
        </Group>
      ))}
      <Group title="Price">
        {[undefined, ...(Object.keys(priceBands) as PriceBand[])].map((band) => (
          <label key={band ?? "any"} className="flex min-h-10 cursor-pointer items-center gap-3">
            <input
              type="radio"
              name={priceName}
              className="size-4.5 accent-indigo"
              checked={shown.price === band}
              onChange={() => update({ ...shown, price: band })}
            />
            {band ? priceBands[band].label : "Any price"}
          </label>
        ))}
      </Group>
    </div>
  );
}
