import { Heart, Search, ShoppingBag, User } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { Stitch } from "@/components/ui/stitch";
import { MobileMenu } from "./mobile-menu";
import { shopLinks } from "./nav-links";

const iconLink =
  "grid size-11 place-items-center rounded-tag transition-colors hover:bg-white";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-cloth">
      <div className="flex h-16 items-center gap-2 px-gutter md:h-20 md:gap-10">
        <MobileMenu />
        <Link href="/" className="rounded-tag">
          <Logo className="text-3xl md:text-4xl" />
        </Link>
        <nav aria-label="Shop" className="hidden md:block">
          <ul className="flex gap-7 font-medium">
            {shopLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-block py-3 decoration-marigold decoration-3 underline-offset-8 hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="-mr-2.5 ml-auto flex">
          <Link href="/search" aria-label="Search" className={iconLink}>
            <Search aria-hidden size={22} />
          </Link>
          <Link href="/wishlist" aria-label="Wishlist" className={`${iconLink} max-md:hidden`}>
            <Heart aria-hidden size={22} />
          </Link>
          <Link href="/login" aria-label="Log in" className={`${iconLink} max-md:hidden`}>
            <User aria-hidden size={22} />
          </Link>
          <Link href="/cart" aria-label="Bag" className={iconLink}>
            <ShoppingBag aria-hidden size={22} />
          </Link>
        </div>
      </div>
      <Stitch className="text-indigo" />
    </header>
  );
}
