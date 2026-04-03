export type TaskStatus = "pending" | "completed";

export type Task = {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  userId: string;
  createdAt: string;
};

export type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type PaginatedTasksResponse = {
  items: Task[];
  pagination: Pagination;
};

export type TaskPayload = {
  title: string;
  description?: string;
  status?: TaskStatus;
};

export type TaskFilters = {
  page?: number;
  limit?: number;
  search?: string;
  status?: TaskStatus;
};
