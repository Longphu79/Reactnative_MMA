import axios from "axios";

const API = axios.create({
  baseURL: "http://10.12.50.65:5000/api"
});

export default API;