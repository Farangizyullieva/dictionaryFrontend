import { create } from "axios";

export const axiosClient = create({
  baseURL: "http://localhost:7777/api/v1",
  withCredentials: true,
});