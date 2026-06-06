import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllBoards, createBoard } from "../services/boardService";

function Boards() {
  const [boards, setBoards] = useState([]);
  const [title, setTitle] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchBoards();
  }, []);

  const fetchBoards = async () => {
    const data = await getAllBoards();
    setBoards(data.boards);
  };

  const handleCreateBoard = async () => {
    if (!title.trim()) return;

    try {
      const data = await createBoard({
        title,
      });

      setBoards((prev) => [...prev, data.board]);
      setTitle("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <button 
      className="border-red-600 border bg-red-500 rounded-md p-1 px-3 text-lg font-black text-white"
        onClick={() => {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
        }}
      >
        Logout
      </button>
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-slate-800">My Boards</h1>

        <p className="mt-2 text-slate-500">
          Organize projects and track progress.
        </p>
      </div>

      {/* Create Board */}
      <div className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold text-slate-800">
          Create New Board
        </h2>

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Enter board title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <button
            onClick={handleCreateBoard}
            className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Create
          </button>
        </div>
      </div>

      {/* Boards Grid */}
      <div>
        <h2 className="mb-4 text-xl font-semibold text-slate-800">
          Your Boards ({boards.length})
        </h2>

        {boards.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="text-slate-500">No boards created yet.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {boards.map((board) => (
              <div
                key={board._id}
                onClick={() => navigate(`/board/${board._id}`)}
                className="cursor-pointer rounded-2xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-lg font-bold text-blue-600">
                    {board.title.charAt(0).toUpperCase()}
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-slate-800">
                  {board.title}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Click to open board
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Boards;
