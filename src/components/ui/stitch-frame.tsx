import { useId } from "react";

/** Stitches that sew themselves around the edge once. The parent must be `relative` with `p-4`. */
export function StitchFrame({ className = "text-indigo" }: { className?: string }) {
  const id = useId();
  return (
    <svg
      aria-hidden
      className={`pointer-events-none absolute inset-2 size-[calc(100%-1rem)] overflow-visible ${className}`}
    >
      {/* A solid line grows around the edge and uncovers the stitches below it. */}
      <mask id={id} maskUnits="userSpaceOnUse" x="-5" y="-5" width="110%" height="110%">
        <rect width="100%" height="100%" fill="none" stroke="white" strokeWidth="8" pathLength="1" className="sew" />
      </mask>
      <rect
        width="100%"
        height="100%"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeDasharray="12 7"
        mask={`url(#${id})`}
      />
    </svg>
  );
}
