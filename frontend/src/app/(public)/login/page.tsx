"use client";

import { useForm } from "react-hook-form";
import { ButtonComponent } from "../../../components/buttonComponent";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginDTO, loginUserSchema } from "../../../schemas/userSchemasFront";
import { loginService } from "../../../api/loginService";
import { useState } from "react";
import { Alert, Box, TextField, Typography } from "@mui/material";
import Image from "next/image";
import { ID_KEY, TOKEN_KEY, useAuth } from "@/context/authContext ";
import { useRouter } from "next/navigation";

export const LoginPage = () => {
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
      localStorage.setItem(TOKEN_KEY, resposta?.token);
      localStorage.setItem(ID_KEY, resposta?.id);
      console.log(resposta);
      setSuccessPage(true); // se der certo o modal com a mensagem aparece
      setmsg(`Usuario logado`);
      router.push("/userArea");
      authCtx?.setToken(localStorage.getItem(TOKEN_KEY) as string);
      authCtx?.setId(localStorage.getItem(ID_KEY) as string);
    } catch (error: any) {
      setErrorPage(true); // se der errado o modal de erro aparece
      setmsg(error.message); // definimos a mensagem de erro!
      resetField("password");
      localStorage.clear();
    }
  };

  return (
    <Box
      component="form"
      sx={{
        "& .MuiTextField-root": { m: 1, color: "primary.main" },
        "& .MuiInputBase-input::placeholder": {
          color: "primary.main",
          opacity: 1,
        },
        height: "90vh",
      }}
      onSubmit={handleSubmit(enviarForm)} // usamos a função para enviar o forms
      className=" flex flex-col mx-auto h-auto items-center justify-center gap-3"
    >
      <Image src="/ttjlogo.png" alt="logo-ttj" width={120} height={120} />
      <TextField
        {...register("email")}
        // definimos a regra
        type="text"
        placeholder="Digite seu E-mail"
        label="E-mail"
        error={!!errors.email}
        helperText={errors.email?.message}
      />
      <TextField
        {...register("password")}
        // definimos a regra
        type="text"
        placeholder="Digite sua senha"
        label="Senha"
      />

      <ButtonComponent value="Login" type="submit" />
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
        <>
          <Alert
            sx={{ cursor: "pointer" }}
            severity="success"
            onClick={() => setSuccessPage(false)}
          >
            {msg}
          </Alert>
        </>
      )}
      <div className="flex items-center justify-center mx-auto gap-1">
        <Typography variant="subtitle2">Não tem cadastro?</Typography>
        <Typography
          variant="subtitle2"
          component="a"
          href="/register"
          sx={{ color: "primary.main", fontWeight: 700, cursor: "pointer" }}
        >
          Cadastre-se!
        </Typography>
      </div>
    </Box>
  );
};
export default LoginPage;
