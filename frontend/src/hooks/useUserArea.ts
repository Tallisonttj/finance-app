import { areaUserService, deleteUserService, updateUserService } from "@/api/userService";
import UserArea from "@/app/(private)/userArea/page";
import { useAuth } from "@/context/authContext ";
import { updateUserDTO, updateUserSchema } from "@/schemas/userSchemasFront";
import { clearStorage, getLocaleStorage, setStorage } from "@/utils/authSotarage";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { ChangeEvent, useEffect, useState } from "react";
import { useForm } from "react-hook-form";




  const useUserArea = () => {
     const router = useRouter();
      const authCtx = useAuth();
      const [getList, setGetlist] = useState<updateUserDTO>();
      const [file, setFile] = useState<File | null>(null);
      const [getfile, setGetfile] = useState("");
      const [successPage, setSuccessPage] = useState(false);
      const [erroPage, setErrorPage] = useState(false);
      const [msg, setmsg] = useState("");
      const [removePhotoArea, setRemovePhotoArea] = useState(false);
      const [PhotoPreview, setPhotoPreview] = useState('');
    
      const API_URL = process.env.NEXT_PUBLIC_API_URL ;
      const isAuthenticated = !!authCtx?.authToken.token;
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
          const userArea = await areaUserService(authCtx?.authToken.id as string);
          setGetlist(userArea);
          URL.revokeObjectURL(getfile)
          if(userArea?.photo && userArea?.photo !== 'null'){
            setPhotoPreview(`${API_URL}photos/${userArea.photo}`)
            setRemovePhotoArea(true)
          }else{
            setPhotoPreview(``)
            setRemovePhotoArea(false)
          }
          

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
            authCtx?.authToken.id as string,
            data,
            file as File,
          );
          setSuccessPage(true);
          setmsg("Usuario atualizado");
          setStorage(update?.token, update?.id)
          authCtx?.setAuthToken({token:getLocaleStorage().token, id:getLocaleStorage().id})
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
            setPhotoPreview(`${urlTemporaria}`)
            console.log(PhotoPreview)
            setRemovePhotoArea(true)
          } else {
            setErrorPage(true);
            setmsg("Tipo de arquivo não permitido");
          }
        }else{
          setFile(null)
        }
      };

      const removePhoto = () => {
        setSuccessPage(false); //zeramos todos os states
        setErrorPage(false); //zeramos todos os states
        setmsg(""); // zeramos todos os states de mensagem ou modal
            URL.revokeObjectURL(getfile);
            setValue("photo", "null");
            setFile(null)
            setPhotoPreview('')
            setRemovePhotoArea(false)
        }
      const cancelUpdate = () => {
        setSuccessPage(false); //zeramos todos os states
        setErrorPage(false); //zeramos todos os states
        setmsg(""); // zeramos todos os states de mensagem ou modal
            URL.revokeObjectURL(getfile);
            get()
      }

       const deleteUser = async () => {
        setSuccessPage(false); //zeramos todos os states
        setErrorPage(false); //zeramos todos os states
        setmsg(""); // zeramos todos os states de mensagem ou modal
         await deleteUserService(authCtx?.authToken.id as string)
         clearStorage()
         router.push('/')
      }

      useEffect(() => {
        get();
      }, []);
      
      useEffect(() => {
        if (getList) {
          reset(getList);
        }
      }, [getList, reset]);

      return {getList, setGetlist, getfile, setGetfile, successPage, erroPage, pegarUrl, updateUser, API_URL, msg, register, handleSubmit, errors, isAuthenticated, setErrorPage, setSuccessPage, removePhoto, setRemovePhotoArea, removePhotoArea, PhotoPreview, cancelUpdate, deleteUser}
  }

  export default useUserArea