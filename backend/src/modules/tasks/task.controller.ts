import type { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { apiResponse } from "../../utils/api-response.util.js";
import { TaskService } from "./task.service.js";
import { taskQuerySchema } from "./task.validation.js";

export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  private getTaskId(req: Request) {
    return String(req.params.id);
  }

  getTasks = async (req: Request, res: Response) => {
    const query = taskQuerySchema.parse(req.query);

    const result = await this.taskService.getTasks({
      userId: req.user!.sub,
      page: query.page,
      limit: query.limit,
      status: query.status,
      search: query.search,
    });

    return res.status(StatusCodes.OK).json(apiResponse("Tasks fetched successfully", result));
  };

  createTask = async (req: Request, res: Response) => {
    const task = await this.taskService.createTask({
      userId: req.user!.sub,
      title: req.body.title,
      description: req.body.description,
      status: req.body.status,
    });

    return res
      .status(StatusCodes.CREATED)
      .json(apiResponse("Task created successfully", task));
  };

  getTask = async (req: Request, res: Response) => {
    const task = await this.taskService.getTaskById(this.getTaskId(req), req.user!.sub);

    return res.status(StatusCodes.OK).json(apiResponse("Task fetched successfully", task));
  };

  updateTask = async (req: Request, res: Response) => {
    const task = await this.taskService.updateTask(this.getTaskId(req), req.user!.sub, req.body);

    return res.status(StatusCodes.OK).json(apiResponse("Task updated successfully", task));
  };

  deleteTask = async (req: Request, res: Response) => {
    await this.taskService.deleteTask(this.getTaskId(req), req.user!.sub);

    return res.status(StatusCodes.OK).json(apiResponse("Task deleted successfully"));
  };

  toggleTask = async (req: Request, res: Response) => {
    const task = await this.taskService.toggleTask(this.getTaskId(req), req.user!.sub);

    return res.status(StatusCodes.OK).json(apiResponse("Task toggled successfully", task));
  };
}
