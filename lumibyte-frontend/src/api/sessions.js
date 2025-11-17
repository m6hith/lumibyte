import axios from "axios";
const API = "http://localhost:4000/api";

export const createSession = async () => {
  const res = await axios.post(`${API}/sessions`, {});
  return res.data;
};

export const getSessions = async () => {
  const res = await axios.get(`${API}/sessions`);
  return res.data;
};

export const getSessionHistory = async (id) => {
  const res = await axios.get(`${API}/sessions/${id}`);
  return res.data;
};
