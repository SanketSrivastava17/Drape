/** Stitched divider line. Set its colour with a text-* class. */
export function Stitch({ className = "text-marigold" }: { className?: string }) {
  return <div aria-hidden className={`stitch ${className}`} />;
}
