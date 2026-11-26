import { LoginDTO } from "../schemas/userSchemasFront";
import { api } from "./api";
import { errorFuncionAxios } from "@/utils/errorAxiosFuncion";
import { ID_KEY, TOKEN_KEY } from "@/context/authContext ";

export const loginService = async (dados: LoginDTO) => {
  // criamos uma função que recebe o schema do zod

  try {
    const response = await api.post("user/login", dados); // fazemos a requisção post defindo a porta e os dados que vão ser enviados
    // 
   // recebemos a resposta no console
    return {
      token: response.data.token,
      id: response.data.id,
    };
  } catch (error) {
    // se der erro a gente faz o passo a passo abaixo
    errorFuncionAxios(error);
  }
};
