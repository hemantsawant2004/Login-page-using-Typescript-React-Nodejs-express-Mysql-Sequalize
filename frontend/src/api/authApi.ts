import axios from "axios";

const API = "http://localhost:5000/api/auth";

export const registerUser = (data: any) => axios.post(`${API}/register`, data);
export const loginUser = (data: any) => axios.post(`${API}/login`, data);
export const updateEmail = (id: number, email: string) =>
  axios.put(`${API}/update-email/${id}`, { email });
