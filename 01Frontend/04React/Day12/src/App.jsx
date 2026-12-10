import { useState } from "react";
import { createContext } from "react";
import Header from "./componenet/Header";
import Body from "./componenet/Body";
import Footer from "./componenet/Footer";

function App(){


  return(
    <>
      <h1>Welcome to coder Army</h1>
      <Header></Header>
      <Body></Body>
      <Footer></Footer>
    </>
  )
}
// export const Countcontext = createContext();
// export const Setcountcontext = createContext();
// export const Usercontext = createContext();
// export const Setusercontext = createContext();

// function App(){

//   const [count,setCount] = useState(0);
//   const [user,setUser] = useState("Rohit");

//   return(
//     <>
//       <Countcontext>
//         <Setcountcontext>
//           <Usercontext>
//             <Setusercontext>
//               <h1>Hello coder army</h1>
//               <Header></Header>
//               <Body></Body>
//             </Setusercontext>
//           </Usercontext>
//         </Setcountcontext>
//       </Countcontext>
//     </>
//   )
// }


export default App;