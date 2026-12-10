import { useContext } from "react";
import { CreateCardContext } from "./App";


function CardValue(){

    const {price,totalItem} =  useContext(CreateCardContext);

    return(
        <>
        <h1>Total item added: {totalItem}</h1>
        <h2>Total Price: {price}</h2>
        </>
    )
}

export default CardValue;