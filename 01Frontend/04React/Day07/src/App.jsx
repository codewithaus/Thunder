import { useEffect, useRef, useState } from "react";

function App(){

  const [seconds,setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  // const seconds = useRef(null);
  // const [, re_render] = useState(0);

  console.log("Render");

  useEffect(()=>{

    if(!running) return;

    const intervalId = setInterval(()=>{
      setSeconds(prev => prev+1);
    }, 1000);

    return()=>{
      clearInterval(intervalId);
    }
  },[running]);


  const hours = Math.floor(seconds/3600);
  const minutes = Math.floor((seconds%3600)/60);
  const sec = Math.floor(seconds%60);
 

  return(
    <>
      <div style={{backgroundColor:"rgba(158, 158, 158, 0.3)",backdropFilter:"blur(10px)",padding:"15px",border:"1px solid rgb(255, 255, 255)",borderRadius:"10px",boxShadow:"0px 0px 10px blue"}}>
        <div>
          <h1 style={{fontSize:"1.5rem",fontFamily:"sans-serif",color:"rgb(0, 0, 0)", textShadow:"3px 3px 5px white"}}>Stopwatch: {String(hours).padStart(2,"0")}:{String(minutes).padStart(2,"0")}:{String(sec).padStart(2,"0")}</h1>
        </div>

        <div style={{display:"flex", gap:"5px"}}>
          <button onClick={()=>{setRunning(true);}} style={{border:"none",borderRadius:"5px",color:"white",backgroundColor:"rgba(0, 162, 255, 0.75)"}}>play</button>
          <button onClick={()=>{setRunning(false);}} style={{border:"none",borderRadius:"5px",color:"white",backgroundColor:"rgba(0, 162, 255, 0.75)"}}>stop</button>
          <button onClick={()=>{setRunning(false); setSeconds(0)}} style={{border:"none",borderRadius:"5px",color:"white",backgroundColor:"rgba(0, 162, 255, 0.75)"}}>reset</button>
        </div>
      </div>
    </>
  )
}

export default App;