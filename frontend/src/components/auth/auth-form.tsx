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
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50 to-white px-4 py-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(79,70,229,0.14),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.12),_transparent_28%)]" />
      <div className="relative grid w-full max-w-6xl gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <section className="hidden animate-fade-up lg:block">
          <div className="max-w-md space-y-8 rounded-[2rem] bg-gradient-to-br from-indigo-600 via-indigo-500 to-violet-500 p-10 text-white shadow-[0_30px_80px_rgba(79,70,229,0.28)]">
            <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/95 backdrop-blur">
              TaskFlow
            </div>
            <div className="space-y-5">
              <h1 className="max-w-xs text-3xl font-semibold tracking-tight text-white lg:text-[2.75rem]">
                Stay organized. Get things done.
              </h1>
              <p className="max-w-sm text-base leading-7 text-white/80">
                Organize personal tasks, stay logged in securely, and keep your
                day moving with a clean workflow.
              </p>
            </div>
            <div className="grid gap-4 pt-4 text-sm text-white/80">
              <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur">
                Simple workflow management with secure authentication.
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur">
                Built for a clean, modern SaaS experience.
              </div>
            </div>
          </div>
        </section>

        <div className="animate-fade-up w-full max-w-md rounded-[2rem] border border-white/80 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl lg:ml-auto lg:p-10">
          <div className="mb-10 space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">
              TaskFlow
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
              {mode === "login" ? "Welcome back" : "Create your account"}
            </h1>
            <p className="text-sm text-slate-500">
              {mode === "login"
                ? "Sign in to manage your personal tasks."
                : "Register to start tracking your tasks."}
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col gap-3">
              <label className="block text-sm font-medium text-slate-700">
                Email
              </label>
              <Input
                className="rounded-lg px-4 py-3 focus:ring-4 focus:ring-indigo-100"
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
                className="rounded-lg px-4 py-3 focus:ring-4 focus:ring-indigo-100"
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
              className="w-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-500 shadow-lg hover:scale-105 hover:from-indigo-700 hover:to-violet-600"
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
              className="font-medium text-primary underline underline-offset-4"
              href={mode === "login" ? "/register" : "/login"}
            >
              {mode === "login" ? "Register" : "Sign in"}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
