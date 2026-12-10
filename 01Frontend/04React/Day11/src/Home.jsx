import { useState } from "react";


function Home(){

    const [count,setCount] = useState(0);

    return(
        <>
            <h1>Welcome to Home Page!</h1>
        </>
    )
}

export default Home;