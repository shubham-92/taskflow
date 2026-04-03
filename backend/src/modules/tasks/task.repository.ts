import { Prisma } from "@prisma/client";

import { prisma } from "../../config/prisma.js";

type TaskStatus = "pending" | "completed";

export class TaskRepository {
  async findManyByUser(params: {
    userId: string;
    page: number;
    limit: number;
    status?: TaskStatus;
    search?: string;
  }) {
    const where: Prisma.TaskWhereInput = {
      userId: params.userId,
      status: params.status,
      title: params.search
        ? {
            contains: params.search,
            mode: Prisma.QueryMode.insensitive,
          }
        : undefined,
    };

    const [items, total] = await prisma.$transaction([
      prisma.task.findMany({
        where,
        orderBy: {
          createdAt: "desc",
        },
        skip: (params.page - 1) * params.limit,
        take: params.limit,
      }),
      prisma.task.count({ where }),
    ]);

    return { items, total };
  }

  create(data: { userId: string; title: string; description?: string | null; status?: TaskStatus }) {
    return prisma.task.create({
      data,
    });
  }

  findByIdForUser(id: string, userId: string) {
    return prisma.task.findFirst({
      where: {
        id,
        userId,
      },
    });
  }

  update(
    id: string,
    userId: string,
    data: { title?: string; description?: string | null; status?: TaskStatus },
  ) {
    return prisma.task.updateMany({
      where: {
        id,
        userId,
      },
      data,
    });
  }

  delete(id: string, userId: string) {
    return prisma.task.deleteMany({
      where: {
        id,
        userId,
      },
    });
  }
}
