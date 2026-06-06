import express from "express";

import {
  createTask,
  updateTask,
  deleteTask,
  moveTask,
} from "../controllers/task_controller.js";

import verifyUser from "../middleware/verifyUser.js";

const router = express.Router();

router.post("/", verifyUser, createTask);

router.patch("/:taskId", verifyUser, updateTask);

router.delete("/:taskId", verifyUser, deleteTask);

router.patch("/:taskId/move", verifyUser, moveTask);

export default router;