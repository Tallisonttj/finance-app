

import { prisma } from "../libs/prisma.js";
import type { CreateuUserDTO, updateUserDTO } from "../schemas/userSchemas.js";


export const userRepository = {
    async create(data:CreateuUserDTO){
        return prisma.user.create({
            data
        })

     },
    async findByEmail(email:string, excludeId?:string ){
        return prisma.user.findFirst({
            where:{email, ...(excludeId ? {NOT:{id:excludeId}}: {})},
        })
    },
    async findByCPF(cpf:string, excludeId?:string){
        return prisma.user.findFirst ({
            where:{cpf, ...(excludeId ? {NOT:{id:excludeId}}: {})}
        })
    },
    async findById(id:string){
        return prisma.user.findFirst({
            where:{id:id}
        })
    },
    async findByName(name:string){
        return prisma.user.findFirst({
            where:{name},
            select:{
                id:true
            }
        })
    },
    async AllUser(){
        return prisma.user.findMany({
            select:{
              id:true,
              name:true  
            }
        }) 
    } ,
    async userArea(id:string){
        return prisma.user.findUnique({
            where:{id:id},
            omit:{
                createdAt:true,
                updatedAt:true,
                password:true    
            }
        }) 
    }, 

    async update(id:string, data:updateUserDTO){
        
        return prisma.user.update({
            where:{id:id},
            data
        }) 
    }, 
    async delete(id:string){
        
        return prisma.user.delete({
            where:{id:id},
        }) 
    } 
}