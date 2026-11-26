import { Box, Typography, Button } from "@mui/material";
import { Background } from "../../components/backgroundComponet";
import { LoginPage } from "./login/page";

export default function Page() {

  return (
    <div className="flex w-full h-screen mx-auto ">
      <div className="flex-1 hidden lg:flex">
        <Background />
      </div>
      <div className="flex-1">
        <Box
          sx={{
            p: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 3,
            maxWidth: 500,
            mx: "auto",
            mt: 4,
          }}
          
        >
          <LoginPage/>
        </Box>
      </div>
    </div>
  );
}
