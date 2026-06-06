import { useState } from "react";
import { searchUsers } from "../services/authService";

function InviteMemberModal({
  boardId,
  onClose,
  onInvite,
}) {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);

  const handleSearch = async (value) => {
    setQuery(value);

    if (!value.trim()) {
      setUsers([]);
      return;
    }

    const data = await searchUsers(value);
    setUsers(data.users);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              Invite Members
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Search users and add them to this board.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg px-3 py-2 text-slate-500 transition hover:bg-slate-100"
          >
            ✕
          </button>
        </div>

        {/* Search */}
        <input
          value={query}
          placeholder="Search by name..."
          onChange={(e) =>
            handleSearch(e.target.value)
          }
          className="mb-5 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />

        {/* Results */}
        <div className="max-h-80 space-y-3 overflow-y-auto">
          {users.length === 0 && query && (
            <div className="rounded-xl bg-slate-50 p-6 text-center text-slate-500">
              No users found
            </div>
          )}

          {users.map((user) => (
            <div
              key={user._id}
              className="flex items-center justify-between rounded-xl border border-slate-200 p-3 transition hover:bg-slate-50"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
                  {user.name
                    .charAt(0)
                    .toUpperCase()}
                </div>

                <div>
                  <p className="font-medium text-slate-800">
                    {user.name}
                  </p>

                  {user.email && (
                    <p className="text-sm text-slate-500">
                      {user.email}
                    </p>
                  )}
                </div>
              </div>

              <button
                onClick={() =>
                  onInvite(user._id)
                }
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                Invite
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-4 py-2 text-slate-700 transition hover:bg-slate-100"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default InviteMemberModal;