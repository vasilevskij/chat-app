import axios from "axios";

const API_URL = "http://localhost:5000";

let token = null;

export function setToken(t) {
  token = t;
}

export default {
  register: async (nickname, password) => {
    const res = await axios.post(`${API_URL}/auth/register`, { nickname, password });
    return res.data;
  },

  login: async (nickname, password) => {
    const res = await axios.post(`${API_URL}/auth/login`, { nickname, password });
    setToken(res.data.token);
    return res.data;
  },

  getMessages: async () => {
    const res = await axios.get(`${API_URL}/messages`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
  },

  sendMessage: async (nickname, text) => {
    const res = await axios.post(`${API_URL}/messages`, { text }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
  },

  deleteMessage: async (id) => {
    const res = await axios.delete(`${API_URL}/messages/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
  },

  editMessage: async (id, text) => {
    const res = await axios.put(`${API_URL}/messages/${id}`, { text }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
  }
};