import type { ReactNode } from "react";

/** A small cloth tag, stitched down at both ends. */
export function WovenLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`w-fit bg-cloth p-1.5 text-indigo ${className}`}>
      <div className="border-x-2 border-dashed border-marigold px-4 py-1.5">{children}</div>
    </div>
  );
}
