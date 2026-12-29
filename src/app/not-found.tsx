import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function NotFound() {
  return (
    <EmptyState
      heading="h1"
      title="We can't find that page"
      message="The link may be old, or this part of the store isn't open yet."
      action={
        <Link href="/" className={buttonStyles()}>
          Go to home
        </Link>
      }
    />
  );
}
