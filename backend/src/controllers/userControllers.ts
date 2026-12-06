import { type NextFunction, type Request, type Response } from "express";
import { userService } from "../services/userService.js";
import { createUserSchema, updateUserSchema } from "../schemas/userSchemas.js";
import { AuthService } from "../services/authService.js";
export const userControllers = {
  createUser: async (req: Request, res: Response) => {
    const body = createUserSchema.parse(req.body);
    const user = await userService.create(body);
    res.status(201).json(user);
  },

  updateUser: async (req: Request, res: Response, next: NextFunction) => {
      const { id } = req.params;
      const body = updateUserSchema.parse(req.body);
      let verificarPhoto = {}
      if(req.file){
       verificarPhoto = await userService.updateFile(req.file); 
      }
      const userUpdate = await userService.update(body, id as string);
      res.status(201).json({
        userUpdate,
        verificarPhoto,
      });
    }
      
  ,
  login: async (req: Request, res: Response) => {
    const body = req.body;
    const login = await AuthService.login(body);
    return res.status(200).json(login);
  },

  allUsers: async (req: Request, res: Response) => {
    const list = await userService.getAllUsers();
    return res.status(200).json(list);
  },
  userArea: async (req: Request, res: Response) => {
    const { id } = req.params;
    const userArea = await userService.userArea(id as string);
    return res.status(200).json(userArea);
  },
  delete: async (req: Request, res: Response) => {
    const { id } = req.params;
    await userService.deleteUser(id as string);
    return res.status(200).json({message:'Usuario deletado'});
  },
};
