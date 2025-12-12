import { useState } from "react";
import { useEffect } from "react";


const Mensagem = () => {

    const [isVisible, setIsVisible] = useState(true);

    useEffect(() =>{

        const timer = setTimeout(() => {
      setIsVisible(false); 
    }, 3000); 

    const clean = () => {
        timer(0)
    }
    clean

    },[] )


    return(
        <div>
            <h1>{isVisible == false ? <div></div>: <div>Bem vindo</div>}</h1>
        </div>
    )
}

export default Mensagem