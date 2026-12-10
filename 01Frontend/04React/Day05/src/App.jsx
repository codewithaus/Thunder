import { useEffect, useState } from "react";


function App(){

  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [state, setState] = useState(true);

  useEffect(() => {

    if(!state){
      return;
    }

    
    const intervalId = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
      console.log("Hello");
    },1000);

    return ()=>{
      clearInterval(intervalId);
    }
  },[state]);


  return <>
    <button onClick={() => setState(!state)}>{state? "Show" : "Hide"}</button>
    {
      state&&<h1>Current Time: {time}</h1>
    }
  </>
}

export default App;