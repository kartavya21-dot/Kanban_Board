import Board from "../model/board_schema.js";
import Task from "../model/task_schema.js";

export const createBoard = async (req, res) => {
  try {
    const { title } = req.body;

    const board = await Board.create({
      title,
      createdBy: req.user._id,
      members: [req.user._id],
    });

    res.status(201).json({
      success: true,
      board,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllBoards = async (req, res) => {
  try {
    const boards = await Board.find({
      members: req.user._id,
    });

    res.status(200).json({
      success: true,
      boards,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const getBoardData = async (req, res) => {
  try {
    const { boardId } = req.params;

    const board = await Board.findById(boardId)
      .populate("createdBy", "name email")
      .populate("members", "name email");

    if (!board) {
      return res.status(404).json({
        success: false,
        message: "Board not found",
      });
    }

    const tasks = await Task.find({
      boardId,
    })
      .populate("assignedTo", "name email")
      .sort({
        status: 1,
        position: 1,
      });

    res.status(200).json({
      success: true,
      board,
      members: board.members,
      tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const inviteMember = async (req, res) => {
  try {
    const { boardId } = req.params;
    const { userId } = req.body;

    const board = await Board.findById(boardId);

    if (!board) {
      return res.status(404).json({
        success: false,
        message: "Board not found",
      });
    }

    if (board.members.includes(userId)) {
      return res.status(400).json({
        success: false,
        message: "User already exists in board",
      });
    }

    board.members.push(userId);

    await board.save();

    res.status(200).json({
      success: true,
      message: "Member added successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};