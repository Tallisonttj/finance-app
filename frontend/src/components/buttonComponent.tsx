import { Button } from "@mui/material"


type Props = {
    value:string
    class?:string
    type:string
    onClick?: () => void
}

export const ButtonComponent = (props:Props) => {

    return(
     <Button variant="contained"
      type={props.type}
      onClick={props.onClick}
     >
      {props.value}
     </Button>
    )
   

}