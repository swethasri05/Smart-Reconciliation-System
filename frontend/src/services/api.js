
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getResults = async () => {
  const response = await api.get("/results");
  return response.data;
};

export const getJobs = async () => {
  const res = await api.get("/jobs");
  return res.data;
};

export default api;

