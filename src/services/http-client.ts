import axios, { AxiosRequestConfig } from "axios";

const HTTP_HEADER = {
  "content-type": "application/json",
  accept: "application/json",
};

const HTTP_CLIENT_CONFIG: AxiosRequestConfig = {
  baseURL: import.meta.env.VITE_API_URL,

  withCredentials: true,
  headers: HTTP_HEADER,
};

const HttpClient = axios.create(HTTP_CLIENT_CONFIG);
HttpClient.defaults.withCredentials = true;
export { HttpClient };
