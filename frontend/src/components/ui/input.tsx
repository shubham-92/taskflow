import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/cn";

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-ink shadow-sm placeholder:text-slate-400 focus:border-primary focus:ring-4 focus:ring-indigo-100",
        props.className,
      )}
      {...props}
    />
  );
}
