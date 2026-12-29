"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Stitch } from "@/components/ui/stitch";
import { accountLinks, shopLinks } from "./nav-links";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Open menu"
        className="-ml-2.5 grid size-11 place-items-center rounded-tag md:hidden"
      >
        <Menu aria-hidden size={24} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-indigo px-gutter pb-10 text-white transition duration-300 ease-cloth data-ending-style:-translate-x-full data-starting-style:-translate-x-full md:hidden">
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <Dialog.Close
            aria-label="Close menu"
            className="-ml-2.5 mt-2.5 grid size-11 shrink-0 place-items-center rounded-tag"
          >
            <X aria-hidden size={24} />
          </Dialog.Close>
          <nav aria-label="Menu" className="flex flex-1 flex-col justify-between gap-10 pt-8">
            <ul className="grid gap-3">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} onClick={close} className="font-display text-6xl">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div>
              <Stitch />
              <ul className="grid grid-cols-2 pt-4 text-lg">
                {accountLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} onClick={close} className="block py-2.5">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
