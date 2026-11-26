"use client";

import { areaUserService, updateUserService } from "@/api/userService";
import { HeaderComponent } from "@/components/headerComponent";
import { ID_KEY, TOKEN_KEY, useAuth } from "@/context/authContext ";
import { updateUserDTO, updateUserSchema } from "@/schemas/userSchemasFront";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Alert,
  Avatar,
  Button,
  InputLabel,
  NativeSelect,
  TextField,
  Typography,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { ChangeEvent, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

type UserArea = {
  id: string;
  name: string;
  cpf: string;
  email: string;
  photo?: File;
  profile: string;
};

const UserArea = () => {
  const router = useRouter();
  const authCtx = useAuth();
  const [getList, setGetlist] = useState<updateUserDTO>();
  const [file, setFile] = useState<File>();
  const [getfile, setGetfile] = useState("");
  const [successPage, setSuccessPage] = useState(false);
  const [erroPage, setErrorPage] = useState(false);
  const [msg, setmsg] = useState("");

  const API_URL = "http://localhost:3000";
  const isAuthenticated = !!authCtx?.token;
  const {
    register, //pegamos register
    handleSubmit,
    setValue, // pegamos handleSubmit função para enviar
    formState: { errors },
    reset, // pegamos os erros se a gente quiser mostrar
  } = useForm({
    resolver: zodResolver(updateUserSchema), // dentro do useForm a gente importa o resolver, escolhe o zodResolver e pega o Schema do zod que a gente vai usar
  });

  const get = async () => {
    if (isAuthenticated) {
      const userArea = await areaUserService(authCtx?.id as string);
      setGetlist(userArea);
    } else {
      router.push("/");
    }
  };

  const updateUser = async (data: updateUserDTO) => {
    setSuccessPage(false); //zeramos todos os states
    setErrorPage(false); //zeramos todos os states
    setmsg(""); // zeramos todos os states de mensagem ou modal

    try {  
      let update = await updateUserService(
        authCtx?.id as string,
        data,
        file as File,
      );
      setSuccessPage(true);
      setmsg("Usuario atualizado");
      localStorage.setItem(TOKEN_KEY, update?.token);
      localStorage.setItem(ID_KEY, update?.id);
      authCtx?.setId(localStorage.getItem(ID_KEY) as string);
      authCtx?.setToken(localStorage.getItem(TOKEN_KEY) as string);
    } catch (error: any) {
      setErrorPage(true); // se der errado o modal de erro aparece
      setmsg(error.message); // definimos a mensagem de erro!
    }
  };

  const pegarUrl = (e: ChangeEvent<HTMLInputElement>) => {
    setSuccessPage(false); //zeramos todos os states
    setErrorPage(false); //zeramos todos os states
    setmsg(""); // zeramos todos os states de mensagem ou modal
    if (
      e.target?.files &&
      e.target.files.length > 0 &&
      e.target.files[0] !== null
    ) {
      const arquivo = e.target.files[0];
      const allowed = ["image/jpg", "image/jpeg", "image/png"];
      if (allowed.includes(arquivo.type)) {
        const urlTemporaria = URL.createObjectURL(arquivo);
        setFile(arquivo);
        setGetfile(urlTemporaria);
        setValue("photo", arquivo.name);
      } else {
        setErrorPage(true);
        setmsg("Tipo de arquivo não permitido");
      }
    }
  };
  useEffect(() => {
    get();
  }, []);
  useEffect(() => {
    if (getList) {
      reset(getList);
    }
  }, [getList, reset]);

  return (
    <div className="mx-auto w-screen">
      <div>
        <HeaderComponent name={getList?.name as string}></HeaderComponent>
      </div>
      <div>
        {isAuthenticated && getList && (
          <form
            className="flex flex-col mx-auto max-w-xl p-10 justify-items-start  gap-5 "
            onSubmit={handleSubmit(updateUser, (errors) =>
              console.log("O Zod barrou aqui:", errors),
            )}
          >
            <div className="relative flex items-center mx-auto">
              <Avatar
                sx={{ width: 120, height: 120 }}
                src={`${getfile ? getfile : `${API_URL}/photos/${getList.photo}`}`}
              />
              <div className="flex opacity-0 absolute inset-0 justify-center items-center w-30 h-30 rounded-full bg-black/30 hover:opacity-100">
                <input
                  {...register("photo")}
                  type="file"
                  className="hidden"
                  id="arquivo"
                  onChange={(e) => {
                    pegarUrl(e);
                  }}
                />
                <Typography
                  variant="caption"
                  component="label"
                  htmlFor="arquivo"
                  sx={{ color: "white" }}
                >
                  Alterar foto
                </Typography>
              </div>
            </div>
            <div className="flex flex-col">
              <InputLabel sx={{ color: "primary.main", fontWeight: "bold" }}>
                Nome
              </InputLabel>
              <TextField
                {...register("name")}
                variant="standard"
                error={!!errors.name}
                helperText={errors.name?.message}
              />
            </div>
            <div className="flex flex-col">
              <InputLabel sx={{ color: "primary.main", fontWeight: "bold" }}>
                CPF
              </InputLabel>
              <TextField
                {...register("cpf")}
                variant="standard"
                error={!!errors.cpf}
                helperText={errors.cpf?.message}
              />
            </div>
            <div className="flex flex-col">
              <InputLabel sx={{ color: "primary.main", fontWeight: "bold" }}>
                E-mail
              </InputLabel>
              <TextField
                {...register("email")}
                variant="standard"
                error={!!errors.email}
                helperText={errors.email?.message}
              />
            </div>
            <div className="items-center">
              <InputLabel sx={{ color: "primary.main", fontWeight: "bold" }}>
                Profile
              </InputLabel>
              <NativeSelect {...register("profile")}>
                <option value={"MEMBER"}>PADRÃO</option>
                <option value={"ADMIN"}>ADMIN</option>
              </NativeSelect>
            </div>
            <div className="mt-10 flex gap-3 justify-end">
              <Button variant="contained" type="submit">
                Salvar
              </Button>
              <Button
                variant="contained"
                sx={{
                  backgroundColor: "white",
                  color: "primary.main",
                  border: 1,
                  borderColor: "primary.main",
                  "&:hover": { backgroundColor: "#b2d8d8" },
                }}
              >
                Cancelar
              </Button>
            </div>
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
          </form>
        )}
      </div>
    </div>
  );
};
export default UserArea;
