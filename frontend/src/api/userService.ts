

import { updateUserDTO } from "@/schemas/userSchemasFront";
import { api } from "./api";
import { errorFuncionAxios } from "@/utils/errorAxiosFuncion";




export const areaUserService = async (id:string) => { 
    try {
       const response = await api.get(`user/userArea/${id}`, {
       }) 
       return response.data

    } catch (error) { // se der erro a gente faz o passo a passo abaixo 
      errorFuncionAxios(error)
     
   }
  }
export const getAllusers = async () => { 
    try {
       const response = await api.get(`user/allUsers`, {
       }) 
       return response.data

    } catch (error) { // se der erro a gente faz o passo a passo abaixo 
      errorFuncionAxios(error)
     
   }
  }
export const updateUserService  = async (id:string, data:updateUserDTO, photo:File) => { 
    try {
       const formData = new FormData()
       
       formData.append('name', data.name as string)
       formData.append('cpf', data.cpf as string)
       formData.append('email', data.email as string)
       formData.append('photo', data.photo as string)
       formData.append('photoFile', photo || null )
       formData.append('profile', data.profile as string)


      
       const response = await api.put(`user/userArea/${id}`,formData) 
       
        return {
         token: response.data.userUpdate.token,
         id: response.data.userUpdate.id
      }

    } catch (error) { // se der erro a gente faz o passo a passo abaixo 
      errorFuncionAxios(error)
     
   }
  }

  export const deleteUserService = async (id:string) => { 
    try {
       const response = await api.delete(`user/userArea/${id}`)
       return response.data

    } catch (error) { // se der erro a gente faz o passo a passo abaixo 
      errorFuncionAxios(error)
     
   }
  }