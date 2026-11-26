import { TOKEN_KEY } from "@/context/authContext ";
import { Avatar, Box, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Props = {
  avatar?: string;
  name: string;
};


export const HeaderComponent = ({ avatar, name }: Props) => {
  const [logOut, setLogout] = useState(false);
  const rouuter = useRouter()
  return (
    <Box
      sx={{
        width: "full",
        height: 60,
        display: "flex",
        justifyContent: "flex-end",
        gap: "10px",
        alignItems: "center",
        backgroundColor: "primary.main",
        padding: "25px",
      }}
    >
      <Typography variant="h6" sx={{ color: "white", fontWeight: "bold" }}>
        Olá {name}
      </Typography>
      <Avatar src={avatar} component='button' sx={{cursor:'pointer'}} onClick={() => setLogout(!logOut)
      } />
      {logOut && 
      <div className="fixed mx-auto flex shadow-gray-400 pt-3 shadow-md justify-between top-15 -right-2.5 h-40 w-30">
        <span></span>
        <Typography
          variant="button"
          component='button'
          onClick={() =>  {localStorage.removeItem(TOKEN_KEY), rouuter.push('/') }}
          sx={{
            color: "primary.main",
            height: 30,
            width: 120,
            textAlign: "center",
            fontWeight: "bold",
            fontSize: "18px",
            "&:hover": { backgroundColor: '#b2d8d8', cursor: "pointer" },
          }}
        >
          Sair
        </Typography >
        <span></span>
      </div>}
    </Box>
  );
};
