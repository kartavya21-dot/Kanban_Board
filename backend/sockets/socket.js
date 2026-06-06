const boardUsers = new Map();

export const initializeSocket = (io) => {
  io.on("connection", (socket) => {
    console.log("Connected");

    socket.on(
      "join-board",
      ({ boardId, userId }) => {
        socket.join(boardId);

        if (!boardUsers.has(boardId)) {
          boardUsers.set(boardId, new Set());
        }

        boardUsers
          .get(boardId)
          .add(userId);

        io.to(boardId).emit(
          "online-users",
          [...boardUsers.get(boardId)]
        );

        console.log(boardId);
    console.log(userId);

        socket.boardId = boardId;
        socket.userId = userId;
      }
    );

    socket.on("disconnect", () => {
      const { boardId, userId } =
        socket;

        console.log("disconnect");
        console.log("user: ", socket.userId);
        console.log("board: ", socket.boardId);

      if (
        boardId &&
        boardUsers.has(boardId)
      ) {
        boardUsers
          .get(boardId)
          .delete(userId);

        io.to(boardId).emit(
          "online-users",
          [...boardUsers.get(boardId)]
        );
      }
    });
  });
};