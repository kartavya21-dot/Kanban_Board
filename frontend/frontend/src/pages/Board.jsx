import { useEffect, useState } from "react";
import { getBoardData, inviteMember } from "../services/boardService";
import { useParams } from "react-router-dom";
import Column from "../components/Column";
import CreateTaskModal from "../components/CreateTaskModel";
import {
  createTask,
  deleteTask,
  moveTask,
  updateTask,
} from "../services/taskService";
import InviteMemberModal from "../components/InviteMemverModal";
import socket from "../services/socket";

function Board() {
  const { boardId } = useParams();

  const [board, setBoard] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [members, setMembers] = useState([]);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    fetchBoard();
    const user = JSON.parse(localStorage.getItem("user"));
    console.log({
      boardId,
      userId: user?._id,
    });
    socket.emit("join-board", {
      boardId,
      userId: user?._id,
    });

    console.log("user: ", user?._id);

    socket.on("online-users", (users) => {
      setOnlineUsers(users);
    });

    return () => {
      socket.emit("leave-board", {
        boardId,
        userId: user?._id,
      });

      socket.off("online-users");
    };
  }, []);

  const handleMoveTask = async (taskId, status) => {
    const data = await moveTask(taskId, status);

    setTasks((prev) =>
      prev.map((task) => (task._id === taskId ? data.task : task)),
    );
  };

  const handleInvite = async (userId) => {
    await inviteMember(boardId, userId);

    fetchBoard();

    setShowInviteModal(false);
  };

  const fetchBoard = async () => {
    try {
      const data = await getBoardData(boardId);

      setBoard(data.board);
      setTasks(data.tasks);
      setMembers(data.members);
    } catch (error) {
      console.log(error);
    }
  };

  const handleCreateTask = async (taskData) => {
    const data = await createTask(taskData);

    setTasks((prev) => [...prev, data.task]);
  };

  const handleUpdateTask = async (taskId, payload) => {
    const data = await updateTask(taskId, payload);

    setTasks((prev) =>
      prev.map((task) => (task._id === taskId ? data.task : task)),
    );

    setSelectedTask(null);
  };

  const handleDeleteTask = async (taskId) => {
    await deleteTask(taskId);

    setTasks((prev) => prev.filter((task) => task._id !== taskId));

    setSelectedTask(null);
  };

  const todoTasks = tasks.filter((task) => task.status === "todo");
  const progressTasks = tasks.filter((task) => task.status === "in-progress");
  const reviewTasks = tasks.filter((task) => task.status === "review");
  const doneTasks = tasks.filter((task) => task.status === "done");

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      {/* Header */}
      <div className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-800">
              {board?.title}
            </h1>

            <p className="mt-2 text-slate-500">
              Manage tasks, collaborate with your team, and track progress.
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            + Create Task
          </button>
        </div>
      </div>

      <div className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-800">
              Team Members
            </h3>

            <p className="text-sm text-slate-500">
              Collaborate with your team on this board
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
              {members.length} Members
            </span>

            <button
              onClick={() => setShowInviteModal(true)}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              + Invite
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {members.map((member) => (
            <div
              key={member._id}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 transition hover:bg-slate-100"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
                {member.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <p className="font-medium text-slate-700">{member.name}</p>
              </div>
              <div>
                {onlineUsers.includes(member._id) ? "online" : "offline"}
              </div>
              <div
                className={`h-3 w-3 rounded-full ${
                  onlineUsers.includes(member._id)
                    ? "bg-green-500"
                    : "bg-gray-400"
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Columns */}
      <div className="flex gap-6 overflow-x-auto pb-4">
        <div className="min-w-[300px] flex-1 rounded-xl bg-white p-4 shadow">
          <Column
            title="Todo"
            tasks={todoTasks}
            onTaskClick={setSelectedTask}
            onMove={handleMoveTask}
          />
        </div>

        <div className="min-w-[300px] flex-1 rounded-xl bg-white p-4 shadow">
          <Column
            title="In Progress"
            tasks={progressTasks}
            onTaskClick={setSelectedTask}
            onMove={handleMoveTask}
          />
        </div>

        <div className="min-w-[300px] flex-1 rounded-xl bg-white p-4 shadow">
          <Column
            title="Review"
            tasks={reviewTasks}
            onTaskClick={setSelectedTask}
            onMove={handleMoveTask}
          />
        </div>

        <div className="min-w-[300px] flex-1 rounded-xl bg-white p-4 shadow">
          <Column
            title="Done"
            tasks={doneTasks}
            onTaskClick={setSelectedTask}
            onMove={handleMoveTask}
          />
        </div>
      </div>

      {/* Create Task Modal */}
      {showModal && (
        <CreateTaskModal
          boardId={boardId}
          onClose={() => setShowModal(false)}
          onCreate={handleCreateTask}
        />
      )}

      {/* Edit Task Modal */}
      {selectedTask && (
        <CreateTaskModal
          boardId={boardId}
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onUpdate={handleUpdateTask}
          onDelete={handleDeleteTask}
        />
      )}

      {showInviteModal && (
        <InviteMemberModal
          boardId={boardId}
          onClose={() => setShowInviteModal(false)}
          onInvite={handleInvite}
        />
      )}
    </div>
  );
}

export default Board;
