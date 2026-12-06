"use client";

import { Alert, Box, Button, TextField } from "@mui/material";
import Image from "next/image";
import { Background } from "@/components/backgroundComponent";
import useRegisterArea from "@/hooks/userHooks/useRegisterArea";

const registerPage = () => {
  const registerArea = useRegisterArea();
  return (
    <div className="flex h-full w-full mx-auto">
      <div className="hidden lg:flex-1">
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
          onSubmit={registerArea.handleSubmit(registerArea.enviarForm)} // usamos a função para enviar o forms
          className="flex flex-col mx-auto items-center gap-2"
        >
          <Image src="/ttjlogo.png" alt="logo-ttj" width={120} height={120} />
          <TextField
            {...registerArea.register("name")}
            // definimos a regra
            type="text"
            placeholder="Digite seu nome"
            label="Nome"
            error={!!registerArea.errors.name}
            helperText={registerArea.errors.name?.message}
          />
          <TextField
            {...registerArea.register("cpf")}
            // definimos a regra
            type="text"
            placeholder="Digite seu CPF"
            label="CPF"
            error={!!registerArea.errors.cpf}
            helperText={registerArea.errors.cpf?.message}
          />

          <TextField
            {...registerArea.register("email")}
            // definimos a regra
            type="text"
            placeholder="Digite seu E-mail"
            label="E-mail"
            error={!!registerArea.errors.email}
            helperText={registerArea.errors.email?.message}
          />
          <TextField
            {...registerArea.register("password")}
            type="text"
            placeholder="Digite sua senha"
            label="Senha"
          />

          <Button
            sx={{ color: "primary-main", fontWeight: "bold" }}
            variant="contained"
            type="submit"
          >
            Enviar
          </Button>
          {registerArea.erroPage && (
            <Alert
              sx={{ cursor: "pointer" }}
              severity="error"
              onClick={() => registerArea.setErrorPage(false)}
            >
              {registerArea.msg}
            </Alert>
          )}
          {registerArea.successPage && (
            <Alert
              sx={{ cursor: "pointer" }}
              severity="success"
              onClick={() => registerArea.setSuccessPage(false)}
            >
              {registerArea.msg}
            </Alert>
          )}
        </Box>
      </div>
    </div>
  );
};
export default registerPage;
