"use client";
import { HeaderComponent } from "@/components/headerComponent";
import { ModalComponent } from "@/components/modalComponent";
import useUserArea from "@/hooks/userHooks/useUserArea";

import {
  Alert,
  Avatar,
  Button,
  InputLabel,
  NativeSelect,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";

type UserArea = {
  id: string;
  name: string;
  cpf: string;
  email: string;
  photo?: File;
  profile: string;
};

const UserArea = () => {
  const [delModal, setDelModal] = useState(false);
  
  const area = useUserArea();
  return (
    <>
      {area.isAuthenticated && area.getUser && (
        <div className="mx-auto w-screen flex flex-col">
          <div>
            <HeaderComponent
              name={area.getUser?.name as string}
              avatar={area.PhotoPreview}
            ></HeaderComponent>
          </div>
          <div className="flex flex-col">
            <form
              className="flex flex-col mx-auto max-w-xl p-10 justify-items-start  gap-5 "
              onSubmit={area.handleSubmit(area.updateUser, (errors) =>
                console.log("O Zod barrou aqui:", errors),
              )}
            >
              <div className="relative flex flex-col gap-2 items-center mx-auto">
                <div>
                  <Avatar
                    sx={{ width: 120, height: 120 }}
                    src={area.PhotoPreview}
                  />
                  <div
                    className={`flex opacity-0 absolute inset-0 justify-center items-center w-30 h-30 rounded-full bg-black/30 hover:opacity-100`}
                  >
                    <input
                      {...area.register("photo")}
                      type="file"
                      className="hidden"
                      id="arquivo"
                      onChange={(e) => {
                        area.pegarUrl(e);
                      }}
                    />
                    <Typography
                      variant="caption"
                      component="label"
                      htmlFor="arquivo"
                      sx={{ color: "white", display: "flex" }}
                    >
                      Alterar foto
                    </Typography>
                  </div>
                </div>
                <div
                  className={`${area.removePhotoArea ? "flex" : "hidden"} bg-red-700 p-1 rounded-full hover:bg-red-900
              `}
                >
                  <button
                    {...area.register("photo")}
                    type="button"
                    className="hidden"
                    id="remove"
                    onClick={() => {
                      area.removePhoto();
                    }}
                  />
                  <Typography
                    variant="caption"
                    component="label"
                    htmlFor="remove"
                    sx={{ color: "white", display: "flex" }}
                  >
                    Remover foto
                  </Typography>
                </div>
              </div>
              <div className="flex flex-col">
                <InputLabel sx={{ color: "primary.main", fontWeight: "bold" }}>
                  Nome
                </InputLabel>
                <TextField
                  {...area.register("name")}
                  variant="standard"
                  error={!!area.errors.name}
                  helperText={area.errors.name?.message}
                />
              </div>

              <div className="flex flex-col">
                <InputLabel sx={{ color: "primary.main", fontWeight: "bold" }}>
                  CPF
                </InputLabel>
                <TextField
                  {...area.register("cpf")}
                  variant="standard"
                  error={!!area.errors.cpf}
                  helperText={area.errors.cpf?.message}
                />
              </div>
              <div className="flex flex-col">
                <InputLabel sx={{ color: "primary.main", fontWeight: "bold" }}>
                  E-mail
                </InputLabel>
                <TextField
                  {...area.register("email")}
                  variant="standard"
                  error={!!area.errors.email}
                  helperText={area.errors.email?.message}
                />
              </div>
              <div className="items-center">
                <InputLabel sx={{ color: "primary.main", fontWeight: "bold" }}>
                  Profile
                </InputLabel>
                <NativeSelect {...area.register("profile")}>
                   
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
                  type="button"
                  onClick={area.cancelUpdate}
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
              {area.erroPage && (
                <Alert
                  sx={{ cursor: "pointer" }}
                  severity="error"
                  onClick={() => area.setErrorPage(false)}
                >
                  {area.msg}
                </Alert>
              )}
              {area.successPage && (
                <Alert
                  sx={{ cursor: "pointer" }}
                  severity="success"
                  onClick={() => area.setSuccessPage(false)}
                >
                  {area.msg}
                </Alert>
              )}
            </form>
            <div className="flex mx-auto my-3">
              <Button
                sx={{ color: "primary-main", fontWeight: "bold" }}
                variant="contained"
                type="button"
                onClick={() => setDelModal(true)}
              >
                Deletar Conta
              </Button>
            </div>
            {delModal && (
              <ModalComponent
                msg={"Tem certeza que deseja excluir este usuario?"}
                yesFuncion={() => {
                  area.deleteUser();
                }}
                noFuncion={() => setDelModal(false)}
              />
            )}
          </div>
        </div>
      )}
    </>
  );
};
export default UserArea;
