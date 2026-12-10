import Header from "./components/header.jsx"
import Counter   from "./components/counter.jsx"
import { useState, createContext } from "react";

export const CountContext = createContext();

function App(){
  const [count,setCount] = useState(0);

  return(
    <>
      <CountContext value={{count,setCount}}>
        <h1>I am the App</h1>
        <Header/>
        <Counter/>
      </CountContext>
    </>
  )
}

export default App;