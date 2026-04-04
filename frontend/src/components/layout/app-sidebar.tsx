"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ListTodo, LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

type AppSidebarProps = {
  userEmail?: string;
  onLogout: () => void;
};

const navigation = [
  { label: "Dashboard", href: "/dashboard" as Route, icon: LayoutDashboard },
  { label: "Tasks", href: "/tasks" as Route, icon: ListTodo },
] as const;

export function AppSidebar({ userEmail, onLogout }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <aside className="hidden md:fixed md:inset-y-0 md:left-0 md:flex md:w-60 md:flex-col md:border-r md:border-slate-200 md:bg-white/95 md:backdrop-blur">
        <div className="flex h-full flex-col p-5">
          <div className="mb-10">
            <div className="inline-flex items-center rounded-xl bg-indigo-50 px-3 py-2 text-sm font-semibold text-indigo-600">
              TaskFlow
            </div>
            <p className="mt-3 text-sm text-slate-500">{userEmail}</p>
          </div>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-500 transition duration-200",
                    active && "bg-indigo-50 text-indigo-600 shadow-sm",
                    !active && "hover:bg-slate-50 hover:text-slate-900",
                  )}
                >
                  <Icon className="size-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto">
            <Button variant="outline" className="w-full justify-start rounded-xl" onClick={onLogout}>
              <LogOut className="size-4" />
              Logout
            </Button>
          </div>
        </div>
      </aside>

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:hidden">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-indigo-600">TaskFlow</p>
            <p className="text-sm text-slate-500">{userEmail}</p>
          </div>
          <Button variant="outline" size="sm" onClick={onLogout}>
            <LogOut className="size-4" />
            Logout
          </Button>
        </div>
      </div>
    </>
  );
}
