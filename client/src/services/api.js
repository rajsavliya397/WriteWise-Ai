import axios from "axios";

const API = "http://localhost:5000/api/ai";

export async function emailAPI(data) {
  const response = await axios.post(
    `${API}/email`,
    data
  );

  return response.data;
}

export async function contentAPI(data) {
  const response = await axios.post(
    `${API}/content`,
    data
  );

  return response.data;
}

export async function chatAPI(data) {
  const response = await axios.post(
    `${API}/chat`,
    data
  );

  return response.data;
}
