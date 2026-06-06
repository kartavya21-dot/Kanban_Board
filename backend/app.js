import express from "express";
import cors from "cors";

import taskRoutes from "./routes/task_routes.js";
import boardRoutes from "./routes/board_routes.js";
import userRoutes from "./routes/user_router.js";

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Kanban API Running",
  });
});

app.use("/api/users", userRoutes);
app.use("/api/boards", boardRoutes);
app.use("/api/tasks", taskRoutes);

export default app;