import express from "express";

import {
  register,
  login,
  getMe,
  searchUsers,
} from "../controllers/user_controller.js";

import verifyUser from "../middleware/verifyUser.js";

const router = express.Router();

router.get("/search", verifyUser, searchUsers);

router.post("/register", register);

router.post("/login", login);

router.get("/me", verifyUser, getMe);

export default router;
