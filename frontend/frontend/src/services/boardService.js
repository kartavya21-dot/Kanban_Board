import api from "../api/axios";

export const createBoard = async (data) => {
  const response = await api.post("/boards", data);
  return response.data;
};

export const getBoardData = async (boardId) => {
  const response = await api.get(`/boards/${boardId}`);
  return response.data;
};

export const inviteMember = async (boardId, userId) => {
  const response = await api.post(
    `/boards/${boardId}/members`,
    { userId }
  );

  return response.data;
};

export const getAllBoards = async () => {
  const response = await api.get("/boards");

  return response.data;
};