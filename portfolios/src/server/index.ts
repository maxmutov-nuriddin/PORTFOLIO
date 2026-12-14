import axios from "axios";
import Cookies from "js-cookie";
import { TOKEN } from "../constants";

import { toast } from "react-toastify";

const request = axios.create({
  baseURL: "https://ap-portfolio-backend.up.railway.app/api/v1/",
  timeout: 25000,
});

// Token har so'rovda cookie'dan o'qiladi, shuning uchun login'dan keyin sahifani qayta yuklash shart emas
request.interceptors.request.use((config) => {
  const token = Cookies.get(TOKEN);
  if (token) config.headers.set("Authorization", `Bearer ${token}`);
  return config;
});

request.interceptors.response.use(
  (res) => {
    return res;
  },
  (err) => {
    if (err.response && err.response.data && err.response.data.message) {
      toast.error(err.response.data.message);
    } else {
      toast.error('An error occurred.');
    }
    return Promise.reject(err);
  }
);

export default request;
