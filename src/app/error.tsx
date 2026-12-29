"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error]);

  return (
    <EmptyState
      heading="h1"
      title="This page didn't load"
      message="Something went wrong on our side. Check your connection, then try again."
      action={<Button onClick={() => retry()}>Try again</Button>}
    />
  );
}
