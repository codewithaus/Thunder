import { useState } from "react";


function Home({count,setCount}){

    return(
        <>
            <h1>Welcome to Home Page!</h1>
            <h2>Count: {count}</h2>
            <button onClick={()=>setCount(count+1)}>Increase</button>
        </>
    )
}

// function Home(){

//     const [count,setCount] = useState(0);

//     return(
//         <>
//             <h1>Welcome to Home Page!</h1>
//             <h2>Count: {count}</h2>
//             <button onClick={()=>setCount(count+1)}>Increase</button>
//         </>
//     )
// }

export default Home;