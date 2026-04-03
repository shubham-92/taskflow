"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { api } from "@/lib/api-client";
import { taskQueryKeys } from "@/lib/query-client";
import type { PaginatedTasksResponse, Task, TaskFilters, TaskPayload } from "@/types/task";

export function useTaskListQuery(filters: TaskFilters, enabled = true) {
  return useQuery({
    queryKey: taskQueryKeys.list(filters),
    enabled,
    queryFn: async () => {
      const response = await api.get<{ data: PaginatedTasksResponse }>("/tasks", {
        params: filters,
      });
      return response.data;
    },
  });
}

export function useCreateTaskMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: TaskPayload) => {
      const response = await api.post<{ data: Task }>("/tasks", payload);
      return response.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: taskQueryKeys.all });
    },
  });
}

export function useUpdateTaskMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, payload }: { id: string; payload: TaskPayload }) => {
      const response = await api.patch<{ data: Task }>(`/tasks/${id}`, payload);
      return response.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: taskQueryKeys.all });
    },
  });
}

export function useDeleteTaskMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/tasks/${id}`);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: taskQueryKeys.all });
    },
  });
}

export function useToggleTaskMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await api.patch<{ data: Task }>(`/tasks/${id}/toggle`);
      return response.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: taskQueryKeys.all });
    },
  });
}

