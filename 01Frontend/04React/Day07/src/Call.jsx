import { useCallback, useState } from "react";


function Call(){
    const [count, setCount] = useState(0);

    console.log("render");

    // function handleDisplay(){
    //     console.log("Hello Ji");
    // }

    const handleDisplay = useCallback(()=>{
        console.log("Hi Ji",count);
    },[count]);

    return(
        <>
            <h1>Counter: {count}</h1>
            <button onClick={()=>setCount(count+1)}>Increase</button>
            <button onClick={handleDisplay}>Console</button>
        </>
    )
}

export default Call;