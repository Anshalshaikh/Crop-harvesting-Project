import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

export const getCrops = () => API.get("/crops");
export const getCrop = (name) => API.get(`/crops/${name}`);
