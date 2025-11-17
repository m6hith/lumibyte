import axios from "axios";
const API = "http://localhost:4000/api";

export const sendMessage = async (sessionId, question) => {
  const res = await axios.post(`${API}/sessions/${sessionId}/messages`, {
    question,
    meta: { tableType: "sales_table" },
  });
  return res.data;
};
