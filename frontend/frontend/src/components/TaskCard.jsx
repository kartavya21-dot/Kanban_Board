function TaskCard({ task, onClick, onMove }) {
  const priorityStyles = {
    Low: "bg-green-100 text-green-700",
    Medium: "bg-yellow-100 text-yellow-700",
    High: "bg-red-100 text-red-700",
  };
  const nextStatus = {
    todo: "in-progress",
    "in-progress": "review",
    review: "done",
  };
  return (
    <div
      onClick={() => onClick(task)}
      className="mb-3 flex min-h-[180px] cursor-pointer flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <h4 className="break-words font-semibold text-slate-800">
          {task.title}
        </h4>

        <span
          className={`shrink-0 rounded-full px-2 py-1 text-xs font-medium ${
            priorityStyles[task.priority] || "bg-slate-100 text-slate-700"
          }`}
        >
          {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="mb-3 flex-1 break-words text-sm text-slate-500">
          {task.description}
        </p>
      )}

      {task.assignedTo && (
        <div className="mb-3 flex items-center gap-2 border-t pt-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 font-semibold text-white">
            {task.assignedTo.name?.charAt(0).toUpperCase()}
          </div>

          <span className="truncate text-sm text-slate-600">
            {task.assignedTo.name}
          </span>
        </div>
      )}

      <button
        className="mt-auto rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
        onClick={(e) => {
          e.stopPropagation();

          if (nextStatus[task.status]) {
            onMove(task._id, nextStatus[task.status]);
          }
        }}
      >
        Move →
      </button>
    </div>
  );
}

export default TaskCard;
