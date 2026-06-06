import { moveTask } from "../services/taskService";
import TaskCard from "./TaskCard";

function Column({ title, tasks, onTaskClick, onMove }) {
  const getHeaderStyle = () => {
    switch (title) {
      case "Todo":
        return "bg-slate-100 text-slate-700";
      case "In Progress":
        return "bg-blue-100 text-blue-700";
      case "Review":
        return "bg-yellow-100 text-yellow-700";
      case "Done":
        return "bg-green-100 text-green-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };


  return (
    <div className="w-full rounded-xl bg-slate-50 p-4">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div
          className={`rounded-full px-3 py-1 text-sm font-semibold ${getHeaderStyle()}`}
        >
          {title}
        </div>

        <span className="rounded-full bg-white px-2 py-1 text-xs font-medium text-slate-600 shadow">
          {tasks.length}
        </span>
      </div>

      {/* Tasks */}
      <div className="space-y-3 min-h-[200px]">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onClick={onTaskClick}
              onMove={onMove}
            />
          ))
        ) : (
          <div className="rounded-lg border-2 border-dashed border-slate-300 p-6 text-center text-sm text-slate-400">
            No tasks yet
          </div>
        )}
      </div>
    </div>
  );
}

export default Column;
