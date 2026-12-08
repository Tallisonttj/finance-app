import { loginService } from "@/api/loginService";
import { useAuth } from "@/context/authContext ";
import { LoginDTO, loginUserSchema } from "@/schemas/userSchemasFront";
import { getLocaleStorage, setStorage } from "@/utils/authSotarage";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";



const useLoginArea = () => {
      const router = useRouter();
  const [successPage, setSuccessPage] = useState(false);
  const [erroPage, setErrorPage] = useState(false);
  const [msg, setmsg] = useState("");
  const authCtx = useAuth();
  const {
    register, //pegamos register
    handleSubmit,
    resetField, // pegamos handleSubmit função para enviar
    formState: { errors }, // pegamos os erros se a gente quiser mostrar
  } = useForm({
    resolver: zodResolver(loginUserSchema), // dentro do useForm a gente importa o resolver, escolhe o zodResolver e pega o Schema do zod que a gente vai usar
  });

  const enviarForm = async (data: LoginDTO) => {
    // criamos uma função para enviar o forms
    setSuccessPage(false); //zeramos todos os states
    setErrorPage(false); //zeramos todos os states
    setmsg(""); // zeramos todos os states de mensagem ou modal
    try {
      const resposta = await loginService(data); // usamos a função que criamos a api
         setStorage(resposta?.token, resposta?.id)
        
      console.log(resposta);
      setSuccessPage(true); // se der certo o modal com a mensagem aparece
      setmsg(`Usuario logado`);
      router.push("/transactionArea");
      authCtx?.setAuthToken({token:getLocaleStorage().token, id:getLocaleStorage().id})
     
    } catch (error: any) {
      setErrorPage(true); // se der errado o modal de erro aparece
      setmsg(error.message); // definimos a mensagem de erro!
      resetField("password");
      localStorage.clear();
    }
  };
  return {enviarForm, register, successPage, setSuccessPage, erroPage, setErrorPage, handleSubmit, resetField, errors ,msg }
}

export default useLoginArea