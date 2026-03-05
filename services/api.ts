import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:7289/api", // your .NET API
});

export default api;