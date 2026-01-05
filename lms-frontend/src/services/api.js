import axios from "axios";

const API = axios.create({
  baseURL: "https://YOUR-BACKEND-URL/api"
});

export default API;
