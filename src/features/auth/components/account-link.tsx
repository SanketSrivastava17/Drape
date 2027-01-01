import { User } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { iconLink } from "@/components/ui/icon-link";
import { getUser } from "../queries";

/** The person icon. Only this part of a page waits to find out who you are. */
export function AccountLink() {
  return (
    <Suspense fallback={<Icon href="/login" label="Log in" />}>
      <CurrentLink />
    </Suspense>
  );
}

async function CurrentLink() {
  const user = await getUser();
  return user ? (
    <Icon href="/account" label="Your account" loggedIn />
  ) : (
    <Icon href="/login" label="Log in" />
  );
}

function Icon({ href, label, loggedIn }: { href: string; label: string; loggedIn?: boolean }) {
  return (
    <Link href={href} aria-label={label} className={iconLink}>
      <User aria-hidden size={22} />
      {loggedIn && (
        <span aria-hidden className="absolute top-2 right-2 size-2 rounded-full bg-marigold" />
      )}
    </Link>
  );
}
