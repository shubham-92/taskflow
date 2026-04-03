"use client";

import { useMutation } from "@tanstack/react-query";

import { api } from "@/lib/api-client";
import type { AuthResponse, LoginPayload } from "@/types/auth";

export function useLoginMutation() {
  return useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const response = await api.post<{ data: AuthResponse }>("/auth/login", payload);
      return response.data;
    },
  });
}

export function useRegisterMutation() {
  return useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const response = await api.post<{ data: AuthResponse }>("/auth/register", payload);
      return response.data;
    },
  });
}

export function useLogoutMutation() {
  return useMutation({
    mutationFn: async () => {
      await api.post("/auth/logout");
    },
  });
}

