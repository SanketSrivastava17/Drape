import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/ui/logo";
import { Skeleton } from "@/components/ui/skeleton";
import { Stitch } from "@/components/ui/stitch";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false },
};

const colours = [
  { name: "Indigo", use: "Text, buttons, large blocks", swatch: "bg-indigo" },
  { name: "Marigold", use: "Accents and key actions", swatch: "bg-marigold" },
  { name: "Cloth", use: "Page background", swatch: "bg-cloth" },
  { name: "White", use: "Cards and inputs", swatch: "bg-white" },
  { name: "Slate", use: "Secondary text", swatch: "bg-slate" },
  { name: "Madder", use: "Errors only", swatch: "bg-madder" },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-8 px-gutter py-section lg:grid-cols-[16rem_1fr]">
      <h2 className="font-display text-heading">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default function DesignPage() {
  return (
    <>
      <div className="bg-indigo px-gutter py-section text-white">
        <h1 className="font-display text-display">Indigo Mill</h1>
        <p className="max-w-[48ch] pt-6 text-lg">
          The shared parts every DRAPÉ page is made from.
        </p>
      </div>

      <Section title="Logo">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid place-items-center rounded-tag bg-white py-16">
            <Logo className="text-6xl" />
          </div>
          <div className="grid place-items-center rounded-tag bg-indigo py-16 text-white">
            <Logo className="text-6xl" />
          </div>
        </div>
      </Section>
      <Stitch className="mx-gutter text-indigo" />

      <Section title="Colour">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3">
          {colours.map((colour) => (
            <li key={colour.name}>
              <div className={`h-28 rounded-tag border border-thread ${colour.swatch}`} />
              <p className="pt-3 font-semibold">{colour.name}</p>
              <p className="text-slate">{colour.use}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Stitch className="mx-gutter text-indigo" />

      <Section title="Type">
        <div className="grid gap-6">
          <p className="font-display text-display">Rozha One</p>
          <p className="font-display text-heading">For headings, set large</p>
          <p className="text-title font-semibold">Hind, for everything you read</p>
          <p className="max-w-[60ch]">
            Hind is clear at small sizes, so it handles prices, sizes, forms and
            product details. ₹1,299 stays easy to read on a phone.
          </p>
        </div>
      </Section>
      <Stitch className="mx-gutter text-indigo" />

      <Section title="Buttons">
        <div className="flex flex-wrap gap-4">
          <Button>Add to bag</Button>
          <Button variant="accent">Try it on</Button>
          <Button variant="outline">Save for later</Button>
          <Button variant="quiet">Size guide</Button>
          <Button disabled>Out of stock</Button>
        </div>
      </Section>
      <Stitch className="mx-gutter text-indigo" />

      <Section title="Cards">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          <Card
            media={<div className="size-full bg-indigo" />}
            hoverMedia={<div className="size-full bg-marigold" />}
          >
            <h3 className="font-semibold">Product name</h3>
            <p className="text-slate">Hover to change the image</p>
          </Card>
          <div role="status" aria-label="Loading example">
            <Skeleton className="aspect-3/4" />
            <Skeleton className="mt-3 h-5 w-3/4" />
            <Skeleton className="mt-2 h-5 w-1/3" />
          </div>
        </div>
      </Section>
      <Stitch className="mx-gutter text-indigo" />

      <Section title="Inputs">
        <div className="grid max-w-md gap-6">
          <Input label="Full name" name="name" autoComplete="name" />
          <Input label="Height" name="height" inputMode="numeric" hint="In centimetres, for example 168" />
          <Input
            label="Pincode"
            name="pincode"
            inputMode="numeric"
            defaultValue="4110"
            error="Enter a 6-digit pincode."
          />
        </div>
      </Section>
      <Stitch className="mx-gutter text-indigo" />

      <EmptyState
        title="Your bag is empty"
        message="Pieces you add will wait here until you check out."
        action={<Button>Browse the collection</Button>}
      />
    </>
  );
}
