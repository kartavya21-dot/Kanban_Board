import dotenv from "dotenv";
import { createServer } from "http";
import { Server } from "socket.io";

import app from "./app.js";
import connectDB from "./config/db.js";
import { initializeSocket } from "./sockets/socket.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const server = createServer(app);

export const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

initializeSocket(io);

const startServer = async () => {
  try {
    await connectDB();

    server.listen(PORT, () => {
      console.log(
        `Server running on port ${PORT}`
      );
    });
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

startServer();