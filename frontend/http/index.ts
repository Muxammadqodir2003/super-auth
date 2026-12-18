import axios from "axios";

export const BASE_URL = "http://localhost:3000/api";

export const axiosClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});
