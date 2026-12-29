import type { ReactNode } from "react";

type EmptyStateProps = {
  title: string;
  message: string;
  action?: ReactNode;
  heading?: "h1" | "h2" | "h3";
};

export function EmptyState({ title, message, action, heading: Heading = "h2" }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-start gap-4 px-gutter py-section">
      <Heading className="font-display text-heading">{title}</Heading>
      <p className="max-w-[48ch] text-lg text-slate">{message}</p>
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}
