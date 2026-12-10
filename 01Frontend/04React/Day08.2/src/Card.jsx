import { useContext, useState } from "react"
import { CreateCardContext } from "./App";


function Card({item}){

    const [added, setAdded] = useState(false);
    const {setTotalItem, setTotalPrice} = useContext(CreateCardContext);

    function removeItem(){
        setAdded(false);
        setTotalItem(prev=>prev-1);
        setTotalPrice(prev=>prev-item.price);
    }

    function addItem(){
        setAdded(true);
        setTotalItem(prev=>prev+1);
        setTotalPrice(prev=>prev+item.price);
    }

    return(
        <>
            <h1>name: {item.name}</h1>
            <h2>Price: {item.price}</h2>
            {
                added? <button onClick={removeItem}>Remove</button> : <button onClick={addItem}>Add</button>
            }
        </>
    )
}

export default Card;