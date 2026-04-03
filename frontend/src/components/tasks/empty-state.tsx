import { ClipboardList } from "lucide-react";

import { Button } from "@/components/ui/button";

type EmptyStateProps = {
  onCreate: () => void;
};

export function EmptyState({ onCreate }: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-dashed border-slate-200 bg-white px-6 py-12 text-center shadow-sm">
      <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-indigo-50 text-primary">
        <ClipboardList className="size-6" />
      </div>
      <h3 className="mt-4 text-2xl font-semibold text-slate-900">No tasks yet</h3>
      <p className="mt-2 text-sm text-slate-500">
        Create your first task to start organizing your work in TaskFlow.
      </p>
      <Button className="mt-6 rounded-full" onClick={onCreate}>
        New Task
      </Button>
    </div>
  );
}
