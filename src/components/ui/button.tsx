import { Button as BaseButton } from "@base-ui/react/button";
import type { ComponentProps } from "react";

const variants = {
  primary: "bg-indigo text-white hover:bg-indigo-deep",
  accent: "bg-marigold text-indigo hover:bg-marigold-light",
  outline: "border border-indigo text-indigo hover:bg-indigo hover:text-white",
  quiet: "text-indigo underline decoration-thread decoration-2 underline-offset-6 hover:decoration-indigo",
};

type Style = { variant?: keyof typeof variants; className?: string };

/** Use on a <Link> that should look like a button. */
export function buttonStyles({ variant = "primary", className = "" }: Style = {}) {
  return `inline-flex min-h-12 items-center justify-center gap-2 rounded-tag px-6 font-semibold transition duration-200 ease-cloth active:translate-y-px data-disabled:pointer-events-none data-disabled:opacity-45 ${variants[variant]} ${className}`;
}

type ButtonProps = Omit<ComponentProps<typeof BaseButton>, "className"> & Style;

export function Button({ variant, className, ...props }: ButtonProps) {
  return <BaseButton className={buttonStyles({ variant, className })} {...props} />;
}
