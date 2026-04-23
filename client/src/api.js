import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3001/api';

export async function uploadFiles(files) {
  const formData = new FormData();
  files.forEach((file) => formData.append('files', file));

  const resp = await axios.post(`${API_BASE}/upload`, formData);
  return resp.data;
}

export async function askQuestion(question) {
  const resp = await axios.post(`${API_BASE}/chat`, { question });
  return resp.data;
}

export async function resetProjectApi() {
  const resp = await axios.post(`${API_BASE}/reset`);
  return resp.data;
}

export async function deleteFileFromIndex(fileName) {
  const resp = await axios.post(`${API_BASE}/delete-file`, { fileName });
  return resp.data;
}


