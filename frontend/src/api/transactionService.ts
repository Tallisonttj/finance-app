import { CreateTransactionDTO } from "@/schemas/transactionSchemasFront";
import { api } from "./api";
import { errorFuncionAxios } from "@/utils/errorAxiosFuncion";

export const transactionService = async (dados:CreateTransactionDTO) => { // criamos uma função que recebe o schema do zod 
    
    try {
       const response = await api.post('transaction/newTransaction', dados) // fazemos a requisção
      return {
      msg:'Transação enviada',
      response
    };
    } catch (error) { // se der erro a gente faz o passo a passo abaixo 
      errorFuncionAxios(error)
     
   }
  }
export const getTransactionService = async () => { // criamos uma função que recebe o schema do zod 
    
    try {
       const response = await api.get('transaction/listTransaction') // fazemos a requisção
      return response.data.list;
    } catch (error) { // se der erro a gente faz o passo a passo abaixo 
      errorFuncionAxios(error)
     
   }
  }