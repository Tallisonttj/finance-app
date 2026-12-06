
import { generatedToken } from "../config/passport.js";
import AppError from "../error/AppError.js";
import type { Prisma } from "../generated/prisma/client.js";
import {createUserHash } from "../libs/hash.js";
import { userRepository } from "../repository/userRepository.js";
import type { updateUserDTO } from "../schemas/userSchemas.js";
import fs from 'fs/promises'



export const userService = {

    create: async (data:Prisma.UserCreateInput) => {
     const existEmail = await userRepository.findByEmail(data.email)
     if (existEmail){
        throw new AppError('E-mail ja cadastrado', 409)
     }
    
     const existCPF= await userRepository.findByCPF(data.cpf)
     if (existCPF){
        throw new AppError('CPF ja cadastrado', 409)
     }
     const hashPassword = await createUserHash(data.password)

     const newUser = await userRepository.create({
      ...data,
      password:hashPassword
     })

     const token = generatedToken({id:newUser.id})

     return({
       menssage:`Usuario criado com sucesso` ,
       token,
       id:newUser.id
     })

    },
    update: async (data:updateUserDTO , id:string
    ) => {

     if(data.email){
      console.log({ id, email: data.email })
       const existEmail = await userRepository.findByEmail(data.email, id)
     if (existEmail){
        throw new AppError('E-mail ja cadastrado', 409)
     }
    
     if(data.cpf){
      const existCPF= await userRepository.findByCPF(data.cpf, id)
     if (existCPF){
        throw new AppError('CPF ja cadastrado', 409)
     }
     }
   // const hashPassword = await createUserHash(data.password as string)

     const newUser = await userRepository.update(id, {
      ...data
     })

    const token = generatedToken({id:newUser.id})

     return({
       menssage:`Usuario alterado com sucesso`,
       token,
       id:newUser.id
     })
     }
    

    },
    getAllUsers: async() =>{
       return userRepository.AllUser()
    },

    userArea: async(id:string) =>{
       const user = userRepository.userArea(id)
       return user
    },

    updateFile: async(photoFile:Express.Multer.File) => {
      try {
    const photoRecord = {
      originalName: photoFile.originalname,
      urlPath: `/uploads/photos/${photoFile.filename}`,
    };

    // Aqui entraria a persistência do caminho/metadados no banco de dados
    return photoRecord;
  } catch (err) {
    // Remove o arquivo do disco se algo falhar após o upload
    await fs.unlink(photoFile.path).catch(() => {});
    throw err;
  }
    },
    
    deleteUser: async (id:string) => {
      userRepository.delete(id)
    }
}