import express from "express";
import {
  createBoard,
  getAllBoards,
  getBoardData,
  inviteMember,
} from "../controllers/board_controller.js";

import verifyUser from "../middleware/verifyUser.js";

const router = express.Router();

router.post("/", verifyUser, createBoard);

router.get("/", verifyUser, getAllBoards);

router.get("/:boardId", verifyUser, getBoardData);

router.post(
  "/:boardId/members",
  verifyUser,
  inviteMember
);

export default router;