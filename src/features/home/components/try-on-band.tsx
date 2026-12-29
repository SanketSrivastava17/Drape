import { WovenLabel } from "@/components/ui/woven-label";

export function TryOnBand() {
  return (
    <section className="grid gap-8 bg-marigold px-gutter py-section md:grid-cols-2 md:items-end">
      <h2 className="max-w-[7ch] font-display text-display">You are the model.</h2>
      <div className="grid gap-6 md:pb-3">
        <p className="max-w-[44ch] text-lg">
          Soon you&apos;ll add one photo of yourself, pick a piece, and see it on your own body.
          Your photos will stay private, and you can delete them whenever you like.
        </p>
        <WovenLabel>
          <span className="font-semibold">Virtual try-on is opening soon</span>
        </WovenLabel>
      </div>
    </section>
  );
}
