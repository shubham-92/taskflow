"use client";

import { Check, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Task } from "@/types/task";

type TaskCardProps = {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
};

export function TaskCard({ task, onEdit, onDelete, onToggle }: TaskCardProps) {
  const completed = task.status === "completed";

  return (
    <article className="group rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-md">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="truncate text-2xl font-semibold leading-tight text-slate-900 md:text-lg">
            {task.title}
          </h2>
          <p className="mt-2 line-clamp-2 text-sm text-slate-500">
            {task.description || "No description provided."}
          </p>
        </div>
        <span
          className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize ${
            completed ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
          }`}
        >
          {task.status}
        </span>
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label={`Mark task as ${completed ? "pending" : "completed"}`}
          aria-pressed={completed}
          onClick={() => onToggle(task.id)}
          className={`relative inline-flex h-7 w-12 items-center rounded-full transition ${
            completed ? "bg-emerald-500" : "bg-slate-200"
          }`}
        >
          <span
            className={`inline-flex size-5 transform items-center justify-center rounded-full bg-white text-emerald-500 shadow-sm transition ${
              completed ? "translate-x-6" : "translate-x-1"
            }`}
          >
            {completed ? <Check className="size-3.5" /> : null}
          </span>
        </button>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => onEdit(task)} className="rounded-lg">
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(task.id)}
            className="rounded-lg text-rose-500 hover:bg-rose-50 hover:text-rose-600"
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </div>
    </article>
  );
}
