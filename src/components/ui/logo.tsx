/** DRAPÉ wordmark. The accent on the E is a marigold stitch. Size it with text-*. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span role="img" aria-label="DRAPÉ" className={`inline-block font-display leading-none ${className}`}>
      <span aria-hidden>
        DRAP
        <span className="relative inline-block">
          E
          <svg
            viewBox="0 0 16 9"
            className="absolute top-[-0.1em] left-[0.2em] w-[0.34em] fill-marigold"
          >
            <path d="M7 0h9L7 9H0z" />
          </svg>
        </span>
      </span>
    </span>
  );
}
