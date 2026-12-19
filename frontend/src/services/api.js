
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  if (!config.url?.includes("/auth/login/")) {
    const token = localStorage.getItem("access_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});

export const loginUser = async (username, password) => {
  const response = await api.post("/auth/login/", {
    username,
    password,
  });
  return response.data;
};

export const getEquipment = async () => {
  const response = await api.get("/equipment/");
  return response.data;
};

export const createEquipment = async (data) => {
  const response = await api.post("/equipment/", data);
  return response.data;
};

export const updateEquipment = async (id, data) => {
  const response = await api.patch(`/equipment/${id}/`, data);
  return response.data;
};

export const deleteEquipment = async (id) => {
  await api.delete(`/equipment/${id}/`);
};

export default api;
