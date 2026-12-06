import z from "zod";
import { Status, TipoConta } from "../generated/prisma/client.js";
export const createTransaction = z.object({
  name: z.string({ message: "Nome da despesa é obrigatorio" }).trim(),
  categoryName: z.string().uppercase().trim(),
  total: z.coerce.number().positive(),
  responsavel: z.string(),
  dtVencimento: z.coerce.date(),
  parcelaAtual: z.coerce.number().default(1),
  totalParcelas: z.coerce.number().default(1),
  tipoConta: z.enum(TipoConta).default(TipoConta.INDIVIDUAL),
  formaDePagamento: z.string(),
  status: z.enum(Status).default(Status.PENDENTE),
});

export type CreateTransactionDTO = z.infer<typeof createTransaction>;
