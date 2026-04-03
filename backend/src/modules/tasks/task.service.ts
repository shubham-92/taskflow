import { StatusCodes } from "http-status-codes";

import { AppError } from "../../shared/app-error.js";
import { buildPagination } from "../../utils/pagination.util.js";
import { TaskRepository } from "./task.repository.js";

type TaskStatus = "pending" | "completed";

export class TaskService {
  constructor(private readonly taskRepository: TaskRepository) {}

  async getTasks(params: {
    userId: string;
    page: number;
    limit: number;
    status?: TaskStatus;
    search?: string;
  }) {
    const { items, total } = await this.taskRepository.findManyByUser(params);

    return {
      items,
      pagination: buildPagination(params.page, params.limit, total),
    };
  }

  createTask(params: {
    userId: string;
    title: string;
    description?: string | null;
    status?: TaskStatus;
  }) {
    return this.taskRepository.create(params);
  }

  async getTaskById(id: string, userId: string) {
    const task = await this.taskRepository.findByIdForUser(id, userId);

    if (!task) {
      throw new AppError(StatusCodes.NOT_FOUND, "Task not found");
    }

    return task;
  }

  async updateTask(
    id: string,
    userId: string,
    data: {
      title?: string;
      description?: string | null;
      status?: TaskStatus;
    },
  ) {
    await this.ensureTaskExists(id, userId);
    await this.taskRepository.update(id, userId, data);
    return this.getTaskById(id, userId);
  }

  async deleteTask(id: string, userId: string) {
    await this.ensureTaskExists(id, userId);
    await this.taskRepository.delete(id, userId);
  }

  async toggleTask(id: string, userId: string) {
    const task = await this.getTaskById(id, userId);
    const nextStatus: TaskStatus = task.status === "completed" ? "pending" : "completed";

    await this.taskRepository.update(id, userId, {
      status: nextStatus,
    });

    return this.getTaskById(id, userId);
  }

  private async ensureTaskExists(id: string, userId: string) {
    const task = await this.taskRepository.findByIdForUser(id, userId);

    if (!task) {
      throw new AppError(StatusCodes.NOT_FOUND, "Task not found");
    }
  }
}
