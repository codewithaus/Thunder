import { useState } from "react";

let [count,setCount] = useState(0);
function App(){

  function IncreamentNumber(){
    count++;
    setCount(count+9);
  }

  return(
    <>
      <h1>Counter: {count}</h1>
      <button onClick={IncreamentNumber}>Increase</button>
    </>
  )
}

export default App