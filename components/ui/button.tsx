import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva("inline-flex items-center justify-center rounded-full text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50", {
  variants: {
    variant: {
      primary: "bg-ink px-5 py-3 text-white shadow-soft hover:bg-azure-700 focus-visible:outline-azure-500",
      secondary: "border border-line bg-white px-5 py-3 text-ink hover:border-azure-300 hover:text-azure-700",
      ghost: "px-3 py-2 text-slate-700 hover:text-azure-700"
    }
  },
  defaultVariants: { variant: "primary" }
});

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>;
export function Button({ className, variant, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant }), className)} {...props} />;
}

export function ButtonLink({ href, className, variant, children }: { href: string; className?: string; variant?: VariantProps<typeof buttonVariants>["variant"]; children: React.ReactNode }) {
  return <Link href={href} className={cn(buttonVariants({ variant }), className)}>{children}</Link>;
}
