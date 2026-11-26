"use client";

import { useForm } from "react-hook-form";
import { ButtonComponent } from "../../../components/buttonComponent";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createUserSchema,
  CreateuUserDTO,
} from "../../../schemas/userSchemasFront";
import { useState } from "react";
import { Alert, Box, TextField } from "@mui/material";
import Image from "next/image";
import { Background } from "@/components/backgroundComponet";
import { registerService } from "@/api/registerService"
import { ID_KEY, TOKEN_KEY, useAuth } from "@/context/authContext ";
import { useRouter } from "next/navigation";

const RegisterPage = () => {
  const router = useRouter()
  const authCtx = useAuth()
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
     let resposta =  await registerService(data); // usamos a função que criamos a api

      console.log(resposta?.id +  ' ' + resposta?.token)
      localStorage.setItem(TOKEN_KEY, resposta?.token);
      localStorage.setItem(ID_KEY, resposta?.id);
      setSuccessPage(true); // se der certo o modal com a mensagem aparece
      setmsg("Usuario cadastrado");
      router.push('/userArea')
      authCtx?.setToken(localStorage.getItem(TOKEN_KEY) as string);
      authCtx?.setId(localStorage.getItem(ID_KEY) as string);
    } catch (error: any) {
      setErrorPage(true); // se der errado o modal de erro aparece
      setmsg(error.message); // definimos a mensagem de erro!
    }
  };

  return (
    <div className="flex h-full w-full mx-auto">
      <div className="flex-1">
        <Background />
      </div>
      <div className="flex-1 h-screen">
        <Box
          component="form"
          sx={{
            p: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 3,
            maxWidth: 500,
            maxHeight: 500,
            mx: "auto",
            mt: 10,
            "& .MuiTextField-root": { m: 1, color: "primary.main" },
            "& .MuiInputBase-input::placeholder": {
              color: "primary.main",
              opacity: 1,
            },
          }}
          onSubmit={handleSubmit(enviarForm)} // usamos a função para enviar o forms
          className=" flex flex-col mx-auto items-center gap-2"
        >
          <Image src="/ttjlogo.png" alt="logo-ttj" width={120} height={120} />
          <TextField
            {...register("name")}
            // definimos a regra
            type="text"
            placeholder="Digite seu nome"
            label="Nome"
            error={!!errors.name}
            helperText={errors.name?.message}
          />
          <TextField
            {...register("cpf")}
            // definimos a regra
            type="text"
            placeholder="Digite seu CPF"
            label="CPF"
            error={!!errors.cpf}
            helperText={errors.cpf?.message}
          />

          <TextField
            {...register("email")}
            // definimos a regra
            type="text"
            placeholder="Digite seu E-mail"
            label="E-mail"
            error={!!errors.cpf}
            helperText={errors.email?.message}
          />
          <TextField
            {...register("password")}
            type="text"
            placeholder="Digite sua senha"
            label="Senha"
          />

          <ButtonComponent value="Enviar" type="submit" />
          {erroPage && (
            <Alert
              sx={{ cursor: "pointer" }}
              severity="error"
              onClick={() => setErrorPage(false)}
            >
              {msg}
            </Alert>
          )}
          {successPage && (
            <Alert
              sx={{ cursor: "pointer" }}
              severity="success"
              onClick={() => setSuccessPage(false)}
            >
              {msg}
            </Alert>
          )}
        </Box>
      </div>
    </div>
  );
};
export default RegisterPage;
