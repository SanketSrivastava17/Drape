import type { ReactNode } from "react";

type CardProps = {
  /** Fills the 3:4 frame. */
  media: ReactNode;
  /** Shown on hover, over the first image. */
  hoverMedia?: ReactNode;
  /** From tablet size up, grow the image to fill the space the card is given. */
  stretch?: boolean;
  children: ReactNode;
};

export function Card({ media, hoverMedia, stretch, children }: CardProps) {
  return (
    <article className="group relative flex h-full flex-col">
      <div
        className={`relative aspect-3/4 overflow-hidden rounded-tag bg-white ${stretch ? "md:aspect-auto md:flex-1" : ""}`}
      >
        {media}
        {hoverMedia && (
          <div className="absolute inset-0 opacity-0 transition-opacity duration-500 ease-cloth group-focus-within:opacity-100 group-hover:opacity-100">
            {hoverMedia}
          </div>
        )}
      </div>
      <div className="pt-3">{children}</div>
    </article>
  );
}
