import API from "../api/axios";

export const getAllUsers = () => {
  return API.get("/users");
};