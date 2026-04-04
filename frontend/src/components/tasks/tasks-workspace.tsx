"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { EmptyState } from "@/components/tasks/empty-state";
import { TaskCard } from "@/components/tasks/task-card";
import { TaskModal } from "@/components/tasks/task-modal";
import { TaskSkeleton } from "@/components/tasks/task-skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLogoutMutation } from "@/hooks/use-auth";
import {
  useCreateTaskMutation,
  useDeleteTaskMutation,
  useTaskListQuery,
  useToggleTaskMutation,
  useUpdateTaskMutation,
} from "@/hooks/use-tasks";
import { useAuthStore } from "@/store/auth-store";
import { useToastStore } from "@/store/toast-store";
import type { Task, TaskStatus } from "@/types/task";

export function TasksWorkspace() {
  const router = useRouter();
  const { user, status, clearSession } = useAuthStore();
  const pushToast = useToastStore((state) => state.push);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | TaskStatus>("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const query = useMemo(
    () => ({
      page,
      limit: 6,
      search,
      status: statusFilter === "all" ? undefined : statusFilter,
    }),
    [page, search, statusFilter],
  );

  const tasksQuery = useTaskListQuery(query, status === "authenticated");
  const createTaskMutation = useCreateTaskMutation();
  const updateTaskMutation = useUpdateTaskMutation();
  const deleteTaskMutation = useDeleteTaskMutation();
  const toggleTaskMutation = useToggleTaskMutation();
  const logoutMutation = useLogoutMutation();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [router, status]);

  if (status === "loading") {
    return <div className="p-8 text-sm text-slate-500">Loading your workspace...</div>;
  }

  if (status === "unauthenticated") {
    return null;
  }

  const tasks = tasksQuery.data?.data.items ?? [];
  const pagination = tasksQuery.data?.data.pagination;

  const openCreateModal = () => {
    setSelectedTask(null);
    setIsModalOpen(true);
  };

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
      clearSession();
      pushToast({
        title: "Logged out",
        description: "Your session has been closed successfully.",
        tone: "info",
      });
      router.push("/login");
    } catch (error) {
      pushToast({
        title: "Logout failed",
        description: error instanceof Error ? error.message : "Please try again.",
        tone: "error",
      });
    }
  };

  return (
    <div className="min-h-screen bg-canvas">
      <AppSidebar userEmail={user?.email} onLogout={handleLogout} />

      <main className="px-4 py-6 md:ml-60 md:p-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-8">
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Tasks</h1>
                <p className="mt-2 text-sm text-slate-500">
                  Manage, search, filter, and update your work in one place.
                </p>
              </div>

              <div className="flex gap-3">
                <Button className="rounded-full" onClick={openCreateModal}>
                  New Task
                </Button>
                <Button variant="outline" className="rounded-full" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-md">
                <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  className="pl-10"
                  placeholder="Search tasks by title"
                  value={search}
                  onChange={(event) => {
                    setPage(1);
                    setSearch(event.target.value);
                  }}
                />
              </div>

              <select
                className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm shadow-sm focus:border-primary focus:ring-4 focus:ring-indigo-100"
                value={statusFilter}
                onChange={(event) => {
                  setPage(1);
                  setStatusFilter(event.target.value as "all" | TaskStatus);
                }}
              >
                <option value="all">All statuses</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            {tasksQuery.error ? (
              <p className="mb-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-600">
                {tasksQuery.error.message}
              </p>
            ) : null}

            {tasksQuery.isLoading ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <TaskSkeleton key={index} />
                ))}
              </div>
            ) : null}

            {!tasksQuery.isLoading && tasks.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {tasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={(currentTask) => {
                      setSelectedTask(currentTask);
                      setIsModalOpen(true);
                    }}
                    onToggle={(id) => {
                      void toggleTaskMutation
                        .mutateAsync(id)
                        .then(() =>
                          pushToast({
                            title: "Task updated",
                            description: "Task status changed successfully.",
                            tone: "success",
                          }),
                        )
                        .catch((error: Error) =>
                          pushToast({
                            title: "Unable to update task",
                            description: error.message,
                            tone: "error",
                          }),
                        );
                    }}
                    onDelete={(id) => {
                      void deleteTaskMutation
                        .mutateAsync(id)
                        .then(() =>
                          pushToast({
                            title: "Task deleted",
                            description: "The task has been removed.",
                            tone: "success",
                          }),
                        )
                        .catch((error: Error) =>
                          pushToast({
                            title: "Delete failed",
                            description: error.message,
                            tone: "error",
                          }),
                        );
                    }}
                  />
                ))}
              </div>
            ) : null}

            {!tasks.length && !tasksQuery.isLoading ? <EmptyState onCreate={openCreateModal} /> : null}

            {pagination && pagination.totalPages > 1 ? (
              <div className="mt-6 flex items-center justify-between">
                <p className="text-sm text-slate-500">
                  Page {pagination.page} of {pagination.totalPages}
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    disabled={pagination.page <= 1}
                    onClick={() => setPage((current) => current - 1)}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    disabled={pagination.page >= pagination.totalPages}
                    onClick={() => setPage((current) => current + 1)}
                  >
                    Next
                  </Button>
                </div>
              </div>
            ) : null}
          </section>
        </div>

        <TaskModal
          key={selectedTask?.id ?? "new"}
          open={isModalOpen}
          task={selectedTask}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedTask(null);
          }}
          onSubmit={async (values) => {
            try {
              if (selectedTask) {
                await updateTaskMutation.mutateAsync({ id: selectedTask.id, payload: values });
                pushToast({
                  title: "Task updated",
                  description: "Your changes were saved successfully.",
                  tone: "success",
                });
              } else {
                await createTaskMutation.mutateAsync(values);
                pushToast({
                  title: "Task created",
                  description: "A new task has been added to your workspace.",
                  tone: "success",
                });
              }

              setIsModalOpen(false);
              setSelectedTask(null);
            } catch (error) {
              pushToast({
                title: "Save failed",
                description: error instanceof Error ? error.message : "Please try again.",
                tone: "error",
              });
              throw error;
            }
          }}
        />
      </main>
    </div>
  );
}

