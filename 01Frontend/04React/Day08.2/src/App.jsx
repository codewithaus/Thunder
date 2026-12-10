import Header from "./Header";
import Body from "./Body";
import Footer from "./Footer";
import { createContext, useState } from "react";

export const CreateCardContext = createContext();

function App(){

  const [totalItem, setTotalItem] = useState(0);
  const [price, setTotalPrice] = useState(0);

  return(
    <>
      <CreateCardContext value={{totalItem,setTotalItem,price,setTotalPrice}}>
        <Header></Header>
        <Body></Body>
        <Footer></Footer>
      </CreateCardContext>
    </>
  );
}

export default App;