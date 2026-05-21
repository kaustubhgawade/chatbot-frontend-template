import axios from "axios";

export const api = axios.create({
  baseURL: "/api",
});

export const uploadFiles = async (files: File[]) => {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append("files", file);
  });

  const response = await api.post("/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data;
};

export const queryChat = async (prompt: string) => {
  const response = await api.post("/query", { prompt });
  return response.data;
};