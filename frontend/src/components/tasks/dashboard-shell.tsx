"use client";

import { useEffect } from "react";
import Link from "next/link";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { CheckCircle2, ClipboardList, Clock3, ArrowRight } from "lucide-react";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { Button } from "@/components/ui/button";
import { useLogoutMutation } from "@/hooks/use-auth";
import { useTaskListQuery } from "@/hooks/use-tasks";
import { useAuthStore } from "@/store/auth-store";
import { useToastStore } from "@/store/toast-store";

const tasksRoute = "/tasks" as Route;

export function DashboardShell() {
  const router = useRouter();
  const { user, status, clearSession } = useAuthStore();
  const pushToast = useToastStore((state) => state.push);
  const logoutMutation = useLogoutMutation();

  const tasksQuery = useTaskListQuery({ page: 1, limit: 50 }, status === "authenticated");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [router, status]);

  if (status === "loading") {
    return <div className="p-8 text-sm text-slate-500">Loading your dashboard...</div>;
  }

  if (status === "unauthenticated") {
    return null;
  }

  const tasks = tasksQuery.data?.data.items ?? [];
  const pendingTasks = tasks.filter((task) => task.status === "pending");
  const completedTasks = tasks.filter((task) => task.status === "completed");
  const recentTasks = tasks.slice(0, 5);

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

  const stats = [
    {
      label: "Total Tasks",
      value: tasks.length,
      icon: ClipboardList,
      tone: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Pending",
      value: pendingTasks.length,
      icon: Clock3,
      tone: "bg-amber-50 text-amber-600",
    },
    {
      label: "Completed",
      value: completedTasks.length,
      icon: CheckCircle2,
      tone: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="min-h-screen bg-canvas">
      <AppSidebar userEmail={user?.email} onLogout={handleLogout} />

      <main className="px-4 py-6 md:ml-60 md:p-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-8">
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Dashboard</h1>
                <p className="mt-2 text-sm text-slate-500">
                  Welcome back, {user?.email}. Here is your task overview.
                </p>
              </div>

              <div className="flex gap-3">
                <Link href={tasksRoute}>
                  <Button className="rounded-full">
                    Open Tasks
                    <ArrowRight className="size-4" />
                  </Button>
                </Link>
                <Button variant="outline" className="rounded-full" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            </div>
          </section>

          <section className="grid gap-6 md:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <article
                  key={stat.label}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className={`inline-flex rounded-xl p-3 ${stat.tone}`}>
                    <Icon className="size-5" />
                  </div>
                  <p className="mt-4 text-sm text-slate-500">{stat.label}</p>
                  <p className="mt-2 text-3xl font-semibold text-slate-900">{stat.value}</p>
                </article>
              );
            })}
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">Recent Tasks</h2>
                <p className="mt-2 text-sm text-slate-500">
                  Your latest tasks at a glance before you jump into the full workspace.
                </p>
              </div>
              <Link href={tasksRoute} className="text-sm font-medium text-primary">
                View all
              </Link>
            </div>

            {tasksQuery.isLoading ? (
              <p className="text-sm text-slate-500">Loading task overview...</p>
            ) : null}

            {!tasksQuery.isLoading && recentTasks.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-6 py-10 text-center">
                <p className="text-lg font-semibold text-slate-900">No tasks yet</p>
                <p className="mt-2 text-sm text-slate-500">
                  Head to the tasks page to create your first task.
                </p>
                <Link href={tasksRoute} className="mt-5 inline-flex">
                  <Button className="rounded-full">Go to Tasks</Button>
                </Link>
              </div>
            ) : null}

            {!tasksQuery.isLoading && recentTasks.length > 0 ? (
              <div className="space-y-4">
                {recentTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-4"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-base font-medium text-slate-900">{task.title}</p>
                      <p className="mt-1 truncate text-sm text-slate-500">
                        {task.description || "No description provided."}
                      </p>
                    </div>
                    <span
                      className={`ml-4 shrink-0 rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                        task.status === "completed"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-amber-50 text-amber-600"
                      }`}
                    >
                      {task.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : null}
          </section>
        </div>
      </main>
    </div>
  );
}
