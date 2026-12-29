import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { Stitch } from "@/components/ui/stitch";
import { accountLinks, shopLinks } from "./nav-links";

const groups = [
  { title: "Shop", links: shopLinks },
  { title: "Your account", links: accountLinks },
];

export function Footer() {
  return (
    <footer className="bg-indigo px-gutter pt-section pb-8 text-white">
      <div className="grid gap-12 md:grid-cols-[1fr_auto]">
        <Logo className="text-7xl md:text-9xl" />
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12">
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="pb-2 font-semibold text-marigold">{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block py-2 underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <Stitch className="mt-12 text-marigold" />
      <p className="pt-5 text-sm">
        A learning project. Payments run in test mode, so no real orders are placed.
      </p>
    </footer>
  );
}
