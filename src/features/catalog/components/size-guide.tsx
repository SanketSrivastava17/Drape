"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import type { Variant } from "../types";

const columns = [
  { key: "body_chest_cm", label: "Chest" },
  { key: "body_waist_cm", label: "Waist" },
  { key: "body_hips_cm", label: "Hips" },
  { key: "foot_length_cm", label: "Foot length" },
] as const;

export function SizeGuide({ variants }: { variants: Variant[] }) {
  // Show only the measurements this kind of product has.
  const shown = columns.filter((column) => variants.some((v) => v[column.key] !== null));
  if (shown.length === 0) return null;

  return (
    <Dialog.Root>
      <Dialog.Trigger className={buttonStyles({ variant: "quiet", className: "px-0!" })}>
        Size guide
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-indigo/50 transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[85dvh] w-[min(32rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-tag bg-cloth p-5 transition data-ending-style:opacity-0 data-starting-style:opacity-0">
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-display text-title">Size guide</Dialog.Title>
            <Dialog.Close aria-label="Close size guide" className="-mr-2 grid size-11 place-items-center">
              <X aria-hidden size={22} />
            </Dialog.Close>
          </div>
          <Dialog.Description className="pb-4 text-slate">
            Your body measurements, in centimetres.
          </Dialog.Description>
          <table className="w-full border-collapse bg-white text-left">
            <thead>
              <tr className="border-b-2 border-indigo">
                <th scope="col" className="p-3">Size</th>
                {shown.map((column) => (
                  <th key={column.key} scope="col" className="p-3">{column.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {variants.map((variant) => (
                <tr key={variant.size} className="border-b border-thread">
                  <th scope="row" className="p-3">{variant.size}</th>
                  {shown.map((column) => (
                    <td key={column.key} className="p-3">{variant[column.key]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
