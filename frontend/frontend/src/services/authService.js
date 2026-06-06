import api from "../api/axios";

export const registerUser = async (data) => {
  const response = await api.post("/users/register", data);
  return response.data;
};

export const loginUser = async (data) => {
  const response = await api.post("/users/login", data);
  return response.data;
};

export const getMe = async () => {
  const response = await api.get("/users/me");
  return response.data;
};

export const searchUsers = async (
  query
) => {
  const response = await api.get(
    `/users/search?query=${query}`
  );

  return response.data;
};