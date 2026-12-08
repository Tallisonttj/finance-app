
import { getTransactionService, transactionService } from "@/api/transactionService";
import { getAllusers } from "@/api/userService";

import { createTransaction, CreateTransactionDTO } from "@/schemas/transactionSchemasFront";
import {loginUserSchema } from "@/schemas/userSchemasFront";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

type userList = {
    name:string
    id:string
}

const useTransaction = () => {
 
  const [successPage, setSuccessPage] = useState(false);
  const [erroPage, setErrorPage] = useState(false);
  const [getTransactions, setGetTransactions] = useState<CreateTransactionDTO[]>([])
  const [msg, setMsg] = useState('');
  const [userList, setUserList] = useState<userList[]>([]);
 
  const {
    register, //pegamos register
    handleSubmit,
    resetField, // pegamos handleSubmit função para enviar
    formState: { errors },
    control,
  } = useForm({
    defaultValues:{
      totalParcelas:1,
      parcelaAtual:1
    },
    resolver: zodResolver(createTransaction), // dentro do useForm a gente importa o resolver, escolhe o zodResolver e pega o Schema do zod que a gente vai usar
  });

  const enviarForm = async (data: CreateTransactionDTO) => {
    // criamos uma função para enviar o forms
    setSuccessPage(false); //zeramos todos os states
    setErrorPage(false); //zeramos todos os states
    try {
     transactionService(data)
      setSuccessPage(true)
      setMsg('Transação salva no sistema')

      console.log('clicou')

    } catch (error:any) {
      setErrorPage(true); // se der errado o modal de erro aparece
      setMsg(error.message); //
    }
   
  }
  
  const getUsersList = async () => {
     const users = await getAllusers()
     return setUserList(users)
  } ;
  const getTransactionsApi = async () => {
     const transaction = await getTransactionService()
     return setGetTransactions(transaction)
  } ;
  return {enviarForm, getUsersList, register, successPage, setSuccessPage, erroPage, setErrorPage, handleSubmit, resetField, errors , userList, control, getTransactionsApi, getTransactions }
}

export default useTransaction