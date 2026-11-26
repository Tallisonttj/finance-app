
import { ID_KEY, TOKEN_KEY } from "@/context/authContext ";
import { CreateuUserDTO } from "../schemas/userSchemasFront";
import { api } from "./api";
import { errorFuncionAxios } from "@/utils/errorAxiosFuncion";




export const registerService = async (dados:CreateuUserDTO) => { // criamos uma função que recebe o schema do zod 
    
    try {
       const response = await api.post('user/register', dados) // fazemos a requisção
      return {
      token: response.data.token,
      id: response.data.id,
    };
    } catch (error) { // se der erro a gente faz o passo a passo abaixo 
      errorFuncionAxios(error)
     
   }
  }