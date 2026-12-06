"use client";

import useLoginArea from "@/hooks/userHooks/useLoginArea";
import { Alert, Box, Button, TextField, Typography } from "@mui/material";
import Image from "next/image";
export const LoginPage = () => {
  const login = useLoginArea();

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
      onSubmit={login.handleSubmit(login.enviarForm)} // usamos a função para enviar o forms
      className=" flex flex-col mx-auto h-auto items-center justify-center gap-3"
    >
      <Image src="/ttjlogo.png" alt="logo-ttj" width={120} height={120} />
      <TextField
        {...login.register("email")}
        // definimos a regra
        type="text"
        placeholder="Digite seu E-mail"
        label="E-mail"
        error={!!login.errors.email}
        helperText={login.errors.email?.message}
      />
      <TextField
        {...login.register("password")}
        // definimos a regra
        type="text"
        placeholder="Digite sua senha"
        label="Senha"
      />

      <Button
        sx={{ color: "primary-main", fontWeight: "bold" }}
        variant="contained"
        type="submit"
      >
        Entrar
      </Button>
      {login.erroPage && (
        <Alert
          sx={{ cursor: "pointer" }}
          severity="error"
          onClick={() => login.setErrorPage(false)}
        >
          {login.msg}
        </Alert>
      )}
      {login.successPage && (
        <>
          <Alert
            sx={{ cursor: "pointer" }}
            severity="success"
            onClick={() => login.setSuccessPage(false)}
          >
            {login.msg}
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
