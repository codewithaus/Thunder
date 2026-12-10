import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Customer from "./Customer";
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { NavLink } from "react-router";

// function App(){

//   const [page,setPage] = useState("Home");

//   return(
//     <>
//       <button onClick={()=>setPage("Home")}>Home</button>
//       <button onClick={()=>setPage("About")}>About</button>
//       <button onClick={()=>setPage("Contact")}>Contact</button>
//       <button onClick={()=>setPage("Customer")}>Customer</button>
//       {
//         page=="Home"&&<Home/>
//       }
//       {
//         page=="About"&&<About/>
//       }
//       {
//         page=="Contact"&&<Contact/>
//       }
//       {
//         page=="Customer"&&<Customer/>
//       }
//     </>
//   )
// }

// function App(){

//   const path = window.location.pathname;
  // const [page,setPage] = useState()

//   if(path=="/")
//     return <Home/>
  
//   if(path=="/About")
//     return <About/>

//   if(path=="/Contact")
//     return <Contact/>

//   if(path=="/Customer")
//     return <Customer/>
// }



// function App(){

//   const path = window.location.pathname;

//   return(
//     <>
//     <a href="/">Home</a>
//     <a href="/About">About</a>
//     <a href="/Contact">Contact</a>
//     <a href="/Customer">Customer</a>

//     {path=='/'&&<Home/>}
//     {path=='/About'&&<About/>}
//     {path=='/Contact'&&<Contact/>}
//     {path=='/Customer'&&<Customer/>}
//     </>
//   )
// }




// function App(){

//   // let path = window.location.pathname;
//   const [path,setPath] = useState(window.location.pathname);
//   const [count,setCount] = useState(0);

//   function goToHome(){
//     window.history.pushState({},"","/");
//     setPath('/');
//   }

//   function goToAbout(){
//     window.history.pushState({},"","/About");
//     setPath('/About');
//   }

//   function goToContact(){
//     window.history.pushState({},"","/Contact");
//     setPath('/Contact');
//   }

//   function goToCustomer(){
//     window.history.pushState({},"","/Customer");
//     setPath('/Customer');
//   }

//   return(
//     <>
//     <button onClick={goToHome}>Home</button>
//     <button onClick={goToAbout}>About</button>
//     <button onClick={goToContact}>Contact</button>
//     <button onClick={goToCustomer}>Customer</button>

//     {path=='/'&&<Home count={count} setCount={setCount}/>}
//     {path=='/About'&&<About/>}
//     {path=='/Contact'&&<Contact/>}
//     {path=='/Customer'&&<Customer/>}
//     </>
//   )
// }




function App(){

  const [count,setCount] = useState(0);


  return(
    <>
    <nav>
      <NavLink to={"/"}>Home</NavLink>
      <NavLink to={"/About"}>About</NavLink>
      <NavLink to={"/Contact"}>Contact</NavLink>
      <NavLink to={"/Customer"}>Customer</NavLink>
    </nav>
    <Routes>
      <Route path="/" element={<Home count={count} setCount={setCount}></Home>}></Route>
      <Route path="/About" element={<About></About>}></Route>
      <Route path="/Contact" element={<Contact></Contact>}></Route>
      <Route path="/Customer" element={<Customer></Customer>}></Route>
    </Routes>
    </>
  )
}

export default App;