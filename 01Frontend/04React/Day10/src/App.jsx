import { useState } from "react";
import Counter from "./Counter";


function App(){

  const [timer, setTimer] = useState(['First','Second','Third']);

  function increment(){
    setTimer(["Fourth",...timer])
  }

  return(
    <>
      <h1>This our Counter Table</h1>
      <button onClick={increment}>Push</button>
      <div style={{display:"flex",justifyContent:"center", gap:"50px"}}>
      {
        timer.map((val,index)=> <Counter key={val} name={val}/>)
      }
      </div>
    </>
  )
}

export default App;