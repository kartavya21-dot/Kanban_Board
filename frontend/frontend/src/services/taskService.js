import api from "../api/axios";

export const createTask = async (data) => {
  const response = await api.post("/tasks", data);
  return response.data;
};

export const updateTask = async (taskId, data) => {
  const response = await api.patch(
    `/tasks/${taskId}`,
    data
  );

  return response.data;
};

export const deleteTask = async (taskId) => {
  const response = await api.delete(
    `/tasks/${taskId}`
  );

  return response.data;
};

export const moveTask = async (
  taskId,
  status
) => {
  const response = await api.patch(
    `/tasks/${taskId}/move`,
    { status }
  );

  return response.data;
};