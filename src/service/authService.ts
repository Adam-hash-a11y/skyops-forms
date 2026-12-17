import { api } from "./axios";

export const registerUser = async (email: string, password: string) => {
  await api.post("/register", { email, password });
};

export const loginUser = async (email: string, password: string) => {
  const response = await api.post("/login", { email, password });
  return response.data.token as string;
};
