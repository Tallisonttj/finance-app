
import Image from "next/image"


export const Background = () => {

    return (

        <div className="relative h-screen bg-[#124750] w-full  flex justify-center items-center rounded-br-4xl rounded-tr-4xl shadow-black shadow-xl">
           <Image
        src="/background.png"
        alt="plano de fundo ttj"
        width={
            290
        }
        height={
            150
        }
        className="mx-auto"
        />  
        <div className="absolute inset-0  bg-black/40 rounded-br-4xl rounded-tr-4xl">

        </div>
        </div>
      
       
    )

}