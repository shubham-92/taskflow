"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLoginMutation, useRegisterMutation } from "@/hooks/use-auth";
import { useAuthStore } from "@/store/auth-store";
import { useToastStore } from "@/store/toast-store";

const authSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type AuthSchema = z.infer<typeof authSchema>;

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);
  const pushToast = useToastStore((state) => state.push);
  const loginMutation = useLoginMutation();
  const registerMutation = useRegisterMutation();
  const mutation = mode === "login" ? loginMutation : registerMutation;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthSchema>({
    resolver: zodResolver(authSchema),
  });

  const onSubmit = async (values: AuthSchema) => {
    try {
      const response = await mutation.mutateAsync(values);

      if (mode === "login") {
        setSession(response.data.user, response.data.accessToken);
        pushToast({
          title: "Welcome back",
          description: "You are signed in and ready to manage tasks.",
          tone: "success",
        });
        router.push("/dashboard");
        return;
      }

      pushToast({
        title: "Account created",
        description: "Your account is ready. Please sign in to continue.",
        tone: "success",
      });
      router.push("/login");
    } catch {
      return;
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="grid min-h-screen lg:grid-cols-2">
        <section className="relative hidden overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-500 lg:flex">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.18),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.12),_transparent_26%)]" />
          <div className="relative flex w-full items-center px-16 py-14">
            <div className="animate-fade-up max-w-lg">
            <div className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md">
              TaskFlow
            </div>
            <div className="mt-8">
              <h1 className="max-w-md text-4xl font-bold tracking-tight text-white md:text-5xl">
                Plan less. Do more.
              </h1>
              <p className="mt-4 max-w-md text-base leading-7 text-gray-200">
                Stay on top of your tasks with a clean, distraction-free workflow.
              </p>
            </div>
            <div className="mt-6 space-y-3 text-sm text-white/90">
              <div className="rounded-lg bg-white/10 px-4 py-3 backdrop-blur-md">
                Fast and simple task management
              </div>
              <div className="rounded-lg bg-white/10 px-4 py-3 backdrop-blur-md">
                Secure authentication
              </div>
              <div className="rounded-lg bg-white/10 px-4 py-3 backdrop-blur-md">
                Designed for focus and clarity
              </div>
            </div>
          </div>
          </div>
        </section>

        <section className="flex items-center justify-center px-4 py-10 md:px-8">
          <div className="animate-fade-up w-full max-w-md rounded-2xl bg-white p-8 shadow-xl transition-all duration-200 hover:shadow-2xl md:p-10">
          <div className="mb-10 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-indigo-600">
              TASKFLOW
            </p>
            <h1 className="text-2xl font-semibold text-slate-900">
              {mode === "login" ? "Welcome back" : "Create your account"}
            </h1>
            <p className="text-sm text-gray-500">
              {mode === "login"
                ? "Sign in to manage your tasks"
                : "Register to start tracking your tasks"}
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col gap-3">
              <label className="block text-sm font-medium text-slate-700">
                Email
              </label>
              <Input
                className="rounded-lg border-gray-200 px-4 py-3 focus:ring-2 focus:ring-indigo-500"
                type="email"
                placeholder="you@example.com"
                {...register("email")}
              />
              {errors.email ? (
                <p className="text-xs text-rose-600">{errors.email.message}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-3">
              <label className="block text-sm font-medium text-slate-700">
                Password
              </label>
              <Input
                className="rounded-lg border-gray-200 px-4 py-3 focus:ring-2 focus:ring-indigo-500"
                type="password"
                placeholder="••••••••"
                {...register("password")}
              />
              {errors.password ? (
                <p className="text-xs text-rose-600">
                  {errors.password.message}
                </p>
              ) : null}
            </div>

            {mutation.error ? (
              <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-600">
                {mutation.error.message}
              </p>
            ) : null}

            <Button
              className="w-full rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 py-3 text-white transition-all duration-200 hover:scale-105 hover:from-indigo-700 hover:to-purple-700"
              disabled={mutation.isPending}
              type="submit"
            >
              {mutation.isPending
                ? "Please wait..."
                : mode === "login"
                  ? "Sign in"
                  : "Create account"}{" "}
              {!mutation.isPending ? <ArrowRight className="size-4" /> : null}
            </Button>
          </form>

          <p className="mt-6 text-sm text-slate-500">
            {mode === "login" ? "Need an account?" : "Already registered?"}{" "}
            <Link
              className="font-medium text-indigo-600 hover:underline"
              href={mode === "login" ? "/register" : "/login"}
            >
              {mode === "login" ? "Register" : "Sign in"}
            </Link>
          </p>
          </div>
        </section>
      </div>
    </main>
  );
}
