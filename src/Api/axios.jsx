import axios, { AxiosHeaders } from "axios";
import { baseURL } from "./Api";
import Cookie from "cookie-universal";

const cookie = Cookie();

export const Axios = axios.create({
  baseURL,
  timeout: 20000,
});

Axios.interceptors.request.use(
  (config) => {
    const token = cookie.get("e-commerce");
    const headers = AxiosHeaders.from(config.headers);

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    } else {
      headers.delete("Authorization");
    }

    config.headers = headers;
    return config;
  },
  (error) => Promise.reject(error),
);
