export function TaskSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="space-y-3">
          <div className="h-5 w-36 rounded bg-slate-200" />
          <div className="h-4 w-52 rounded bg-slate-100" />
        </div>
        <div className="h-6 w-20 rounded-full bg-slate-100" />
      </div>
      <div className="mb-5 h-6 w-14 rounded-full bg-slate-100" />
      <div className="flex items-center justify-between">
        <div className="h-6 w-12 rounded-full bg-slate-100" />
        <div className="flex gap-2">
          <div className="h-9 w-9 rounded-lg bg-slate-100" />
          <div className="h-9 w-9 rounded-lg bg-slate-100" />
        </div>
      </div>
    </div>
  );
}

