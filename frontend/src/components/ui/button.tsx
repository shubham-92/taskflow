import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/cn";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "outline";
  size?: "default" | "sm" | "icon";
};

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-primary text-white shadow-sm hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-indigo-700 hover:shadow-md",
  secondary:
    "border border-slate-200 bg-white text-ink shadow-sm hover:-translate-y-0.5 hover:scale-[1.02] hover:border-slate-300 hover:shadow-md",
  ghost: "bg-transparent text-slate-500 hover:bg-slate-100 hover:text-ink",
  danger:
    "bg-rose-600 text-white shadow-sm hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-rose-700 hover:shadow-md",
  outline:
    "border border-slate-300 bg-transparent text-slate-700 hover:-translate-y-0.5 hover:scale-[1.02] hover:border-slate-400 hover:bg-white hover:shadow-sm",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  default: "px-4 py-2.5 text-sm",
  sm: "px-3 py-2 text-sm",
  icon: "h-10 w-10 p-0",
};

export function Button({
  className,
  variant = "primary",
  size = "default",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition duration-200 disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}
