"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import type { Task } from "@/types/task";

type TaskModalProps = {
  open: boolean;
  task: Task | null;
  onClose: () => void;
  onSubmit: (values: TaskFormValues) => Promise<void>;
};

export type TaskFormValues = {
  title: string;
  description?: string;
  status?: "pending" | "completed";
};

export function TaskModal({ open, task, onClose, onSubmit }: TaskModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<TaskFormValues>({
    defaultValues: {
      title: task?.title ?? "",
      description: task?.description ?? "",
      status: task?.status ?? "pending",
    },
  });

  useEffect(() => {
    reset({
      title: task?.title ?? "",
      description: task?.description ?? "",
      status: task?.status ?? "pending",
    });
  }, [task, reset]);

  return (
    <Modal open={open} onClose={onClose} title={task ? "Edit task" : "Create task"}>
      <form
        className="space-y-4"
        onSubmit={handleSubmit(async (values) => {
          await onSubmit(values);
        })}
      >
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Title</label>
          <Input placeholder="Ship assessment project" {...register("title", { required: true })} />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Description</label>
          <textarea
            className="min-h-28 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm shadow-sm focus:border-primary focus:ring-4 focus:ring-indigo-100"
            placeholder="Describe the task"
            {...register("description")}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Status</label>
          <select
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm shadow-sm focus:border-primary focus:ring-4 focus:ring-indigo-100"
            {...register("status")}
          >
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="flex flex-col gap-3">
          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Saving..." : task ? "Update Task" : "Create Task"}
          </Button>
          <Button type="button" variant="outline" onClick={onClose} className="w-full">
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
}
