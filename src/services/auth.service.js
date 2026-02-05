import api from "./api";

export const registerUser = (data) =>
  api.post("/auth/register", data);

export const loginUser = (data) =>
  api.post("/auth/login", data);

export const verifyAccount = (code) =>
  api.post("/auth/verify-email", { code });

export const getUserData = () =>
  api.get("/auth/user-data");

export const logoutUser = () =>
  api.post("/auth/logout");
