import { Router } from "express";

import { authenticate } from "../../middleware/auth.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { asyncHandler } from "../../shared/async-handler.js";
import { TaskController } from "./task.controller.js";
import { TaskRepository } from "./task.repository.js";
import { TaskService } from "./task.service.js";
import { createTaskSchema, updateTaskSchema } from "./task.validation.js";

const taskRepository = new TaskRepository();
const taskService = new TaskService(taskRepository);
const taskController = new TaskController(taskService);

export const tasksRouter = Router();

tasksRouter.use(authenticate);
tasksRouter.get("/", asyncHandler(taskController.getTasks));
tasksRouter.post("/", validate(createTaskSchema), asyncHandler(taskController.createTask));
tasksRouter.get("/:id", asyncHandler(taskController.getTask));
tasksRouter.patch("/:id", validate(updateTaskSchema), asyncHandler(taskController.updateTask));
tasksRouter.delete("/:id", asyncHandler(taskController.deleteTask));
tasksRouter.patch("/:id/toggle", asyncHandler(taskController.toggleTask));

