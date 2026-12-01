import { Button } from "@mui/material"


type Props = {
    msg:string,
    yesFuncion: () => void
    noFuncion: () => void
}
export const ModalComponent = ({msg, yesFuncion, noFuncion}:Props) => {

    return (
    <div className="absolute inset-0 bg-transparent flex items-center justify-center">
        <div className="bg-white max-w-3xs flex text-primary font-bold flex-col justify-center items-center px-3 py-6 rounded-2xl mx-auto border text-center">
            {msg}
            <div className="mt-10 flex gap-3 justify-end">
              <Button variant="contained" type="button" sx={{width: 100}} onClick={yesFuncion}>
                Sim
              </Button>
              <Button
                variant="contained"
                type="button"
                onClick={noFuncion}
                sx={{
                  backgroundColor: "white",
                  color: "primary.main",
                  width: 100, 
                  border: 1,
                  borderColor: "primary.main",
                  "&:hover": { backgroundColor: "#b2d8d8" },
                }}
              >
                Não
              </Button>
            </div>
        </div>
    </div>
    )

}