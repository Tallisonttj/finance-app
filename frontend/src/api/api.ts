
import { getLocaleStorage } from "@/utils/authSotarage";
import axios from "axios";


export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL // pegamos a url
})


api.interceptors.request.use((config) => {
  const token = getLocaleStorage().token
  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }
  return config;
});


// criado para receber os erros do Axios
export interface ErrorBackend {
     message:string
     status:number
}