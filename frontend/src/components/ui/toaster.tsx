"use client";

import { CheckCircle2, CircleAlert, Info, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useToastStore } from "@/store/toast-store";

const toneStyles = {
  success: {
    icon: CheckCircle2,
    className: "border-emerald-200 bg-white text-slate-700",
    iconClassName: "text-emerald-500",
  },
  error: {
    icon: CircleAlert,
    className: "border-rose-200 bg-white text-slate-700",
    iconClassName: "text-rose-500",
  },
  info: {
    icon: Info,
    className: "border-indigo-200 bg-white text-slate-700",
    iconClassName: "text-primary",
  },
};

export function Toaster() {
  const items = useToastStore((state) => state.items);
  const remove = useToastStore((state) => state.remove);

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[60] flex w-full max-w-sm flex-col gap-3">
      {items.map((item) => {
        const tone = toneStyles[item.tone ?? "info"];
        const Icon = tone.icon;

        return (
          <div
            key={item.id}
            className={`pointer-events-auto rounded-xl border p-4 shadow-lg ${tone.className}`}
          >
            <div className="flex items-start gap-3">
              <Icon className={`mt-0.5 size-5 ${tone.iconClassName}`} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{item.title}</p>
                {item.description ? (
                  <p className="mt-1 text-sm text-slate-500">{item.description}</p>
                ) : null}
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => remove(item.id)}
              >
                <X className="size-4" />
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

