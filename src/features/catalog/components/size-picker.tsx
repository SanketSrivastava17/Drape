"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import type { Variant } from "../types";
import { SizeGuide } from "./size-guide";

/** A message about the chosen size. */
function stockNote(variant: Variant | undefined) {
  if (!variant) return "Choose a size";
  if (variant.stock <= 3) return `Size ${variant.size} selected. Only ${variant.stock} left.`;
  return `Size ${variant.size} selected`;
}

export function SizePicker({ variants }: { variants: Variant[] }) {
  // With only one size there is nothing to choose, so it starts chosen.
  const only = variants.length === 1 && variants[0].stock > 0 ? variants[0].size : undefined;
  const [size, setSize] = useState(only);
  const name = useId();
  const chosen = variants.find((variant) => variant.size === size);
  const soldOut = variants.every((variant) => variant.stock === 0);

  return (
    <div className="grid gap-3">
      <fieldset>
        <legend className="pb-2 font-semibold">Size</legend>
        <div className="flex flex-wrap gap-2">
          {variants.map((variant) => (
            <label
              key={variant.size}
              className="grid min-h-12 min-w-12 cursor-pointer place-items-center rounded-tag border border-slate bg-white px-3 has-checked:border-indigo has-checked:bg-indigo has-checked:text-white has-disabled:cursor-not-allowed has-disabled:border-thread has-disabled:bg-transparent has-disabled:text-slate has-disabled:line-through has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
            >
              <input
                type="radio"
                name={name}
                value={variant.size}
                checked={size === variant.size}
                disabled={variant.stock === 0}
                onChange={() => setSize(variant.size)}
                className="sr-only"
              />
              <span>
                {variant.size}
                {variant.stock === 0 && <span className="sr-only"> sold out</span>}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <p role="status">{soldOut ? "Sold out" : stockNote(chosen)}</p>
        <SizeGuide variants={variants} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Button disabled>Add to bag</Button>
        <Button variant="accent" disabled>Try it on</Button>
      </div>
      <p className="text-sm text-slate">The bag and virtual try-on are opening soon.</p>
    </div>
  );
}
