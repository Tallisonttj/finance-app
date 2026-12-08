import { realFormated } from "@/utils/formated"

   type Props = {
        name:string
        valorTotal:number
        status:string
        formaPagamento:string
    }


export const TransactionComponent = (props:Props) => {
 

    return (
      <div className="flex items-center justify-center w-screen mt-4">
        <div className="flex flex-col border p-2 gap-1 w-60 items-center justify-center rounded-2xl">
          <div className="flex justify-evenly w-full font-bold text-center">
            <h6>{props.name}</h6>
            <h6>{realFormated(props.valorTotal)}</h6>
          </div>
          <div className="flex justify-evenly w-full text-sm ">
            <p>{props.formaPagamento}</p>
            <p>{props.status}</p>
          </div>
            
           
        </div>
      </div>
    )

}