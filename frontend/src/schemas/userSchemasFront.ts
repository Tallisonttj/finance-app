import z from "zod";

export const createUserSchema = z.object({
  name: z.string().min(2, 'O nome deve ter no minimo 2 letras'),
  cpf: z.string().length(11, "O item deve conter 11 digitos").regex(/^\d{11}$/ , 'O CPF deve conter somente numeros '),
  email: z.email({ message: "O item não é um e-mail valido" }),
  password: z.string(),
});

export type CreateuUserDTO = z.infer<typeof createUserSchema>;

export const loginUserSchema = z.object({
  email: z.email({ message: "O item não é um e-mail valido" }),
  password: z.string(),
});

export type LoginDTO = z.infer<typeof loginUserSchema>;

export const updateUserSchema = z.object({
    name: z.string().min(2, 'O nome deve no minimo 2 letas').optional(),
    cpf:  z.string().length(11,'O item deve conter 11 digitos').optional(),
    email: z.email('O item não é um e-mail valido').optional(),
    password:z.string().optional(),
    photo:z.union([z.string().optional(), z.null().optional()]),
    profile:z.enum(['MEMBER', 'ADMIN']).optional()
})

export type updateUserDTO = z.infer<typeof updateUserSchema>