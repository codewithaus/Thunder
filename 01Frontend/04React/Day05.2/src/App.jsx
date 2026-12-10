import { useMemo, useState } from "react"
import Sum from "./sum";
// import Prime from "./prime";


function App(){

  const [count, setCount] = useState(100);
  const [number, setNumber] = useState(100000);

  const prime = useMemo(()=>{
    let TotalPrime = 0;
    
    if(number>1)
      TotalPrime++;

    for(let i = 3;i<=number;i++){
      TotalPrime++;
      for(let j = 2;j<i;j++){
        if(i%j==0){
          TotalPrime--;
          break;
        }
      }
    }

    return TotalPrime;
  },[number]);


  console.log("App render");

  return(
    <>
      <h1>Counter is:{count}</h1>
      <button onClick={()=>setCount(count+1)}>Increament</button>
      <h2>Number is: {number}</h2>
      <button onClick={()=>setNumber(number+100000)}>Increase Number</button>
      <h3>Total Prime number: {prime}</h3>
      {/* <Prime num={number}/> */}
      <Sum num={count}/>
    </>
  )
}

export default App;