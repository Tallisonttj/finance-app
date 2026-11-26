
import fs from 'fs'
import path from 'path'
import multer, { type FileFilterCallback } from 'multer'
import type { Request } from 'express';



const uploadDir = path.resolve(process.cwd(), "uploads", "photos");

fs.mkdirSync(uploadDir, {recursive:true})

const storage = multer.diskStorage({
    destination: (req:Request, file:Express.Multer.File, cb:(error:Error |null, destination:string) => void) => {
        cb(null,uploadDir)
    },
    filename: (req:Request, file:Express.Multer.File, cb:(error:Error |null, destination:string) => void) => 

        cb(null, `${file.originalname}`)
    

})

const allowedTypes = ["image/jpg", "image/jpeg", "image/png"];

const fileFilter = (req:Request, file:Express.Multer.File, cb:FileFilterCallback ) => {

    if(allowedTypes.includes(file.mimetype)){
        cb(null, true)
    }else{
        cb(new Error("Apenas arquivos, JPG, JPEG ou PNG são permitidos "))
    }

}

export const uploadPhoto = multer({
    storage,
    fileFilter,
    limits:{
        fileSize: 3 * 1024 * 1024
    }
})
