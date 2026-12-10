import { useState ,useContext} from "react";
import { CountContext } from "../App";


function Counter(){
    
    const {count,setCount} = useContext(CountContext);

    return(
        <>
            <h1>Counter is: {count}</h1>
            <button onClick={()=>setCount(count+1)}>Increase</button>
            <button onClick={()=>setCount(count-1)}>Decrease</button>
        </>
    )
}

export default Counter;