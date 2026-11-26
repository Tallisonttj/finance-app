import { TOKEN_KEY } from "@/context/authContext ";
import axios from "axios";


export const api = axios.create({
    baseURL:'http://localhost:3000/', // pegamos a url
})


api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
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