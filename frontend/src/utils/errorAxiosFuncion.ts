import { ErrorBackend } from "@/api/api";
import axios, { AxiosError } from "axios";


export const errorFuncionAxios = (error:unknown) => {

     
     // Verifica se o erro veio da requisição HTTP (Axios)
        if (axios.isAxiosError(error)) {
            const axiosError = error as AxiosError<ErrorBackend>;
            // Pega o código de status HTTP (ex: 400, 422, 500)
            const statusHttp = axiosError.response?.status;
            // Pega a mensagem exata enviada pelo backend
            const mensagem = axiosError.response?.data?.message;
            console.error(`Status: ${statusHttp} Mensagen: ${mensagem}`)
            throw new Error(mensagem);
        }
        // Repassa o erro para o componente tratar (ex: parar o loading do botão)
      throw new Error('Erro no servidor');
    }


