import { registerService } from "@/api/registerService";
import { useAuth } from "@/context/authContext ";
import { createUserSchema, CreateuUserDTO } from "@/schemas/userSchemasFront";
import { getLocaleStorage, setStorage } from "@/utils/authSotarage";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

const useRegisterArea = () => {
  const router = useRouter();
  const authCtx = useAuth();
  const [successPage, setSuccessPage] = useState(false);
  const [erroPage, setErrorPage] = useState(false);
  const [msg, setmsg] = useState("");
  const {
    register, //pegamos register
    handleSubmit, // pegamos handleSubmit função para enviar
    formState: { errors }, // pegamos os erros se a gente quiser mostrar
  } = useForm({
    resolver: zodResolver(createUserSchema), // dentro do useForm a gente importa o resolver, escolhe o zodResolver e pega o Schema do zod que a gente vai usar
  });

  const enviarForm = async (data: CreateuUserDTO) => {
    // criamos uma função para enviar o forms
    setSuccessPage(false); //zeramos todos os states
    setErrorPage(false); //zeramos todos os states
    setmsg(""); // zeramos todos os states de mensagem ou modal

    try {
      let resposta = await registerService(data); // usamos a função que criamos a api
      setStorage(resposta?.token, resposta?.id);
      setSuccessPage(true); // se der certo o modal com a mensagem aparece
      setmsg("Usuario cadastrado");
      router.push("/userArea");
      authCtx?.setAuthToken({
        token: getLocaleStorage().token,
        id: getLocaleStorage().id,
      });
    } catch (error: any) {
      setErrorPage(true); // se der errado o modal de erro aparece
      setmsg(error.message); // definimos a mensagem de erro!
    }
  };
  return {register, handleSubmit, errors, enviarForm, successPage, erroPage, msg, useRegisterArea, setSuccessPage, setErrorPage}
};

export default useRegisterArea