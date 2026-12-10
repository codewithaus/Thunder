import React from "react"
import ReactDOM from "react-dom/client"

function Header(){

    return( 
        <>
            <h1>Welcome to Coder Army</h1>
            <h2>We sell courses here</h2>
        </>
    )
}

function Main(){

    return (
        <>
            <p>Here we are going to talk about strike what course we offer</p>
            <ul>
                <li>Web Development</li>
                <li>DSA</li>
                <li>GenAI</li>
                <li>System Design</li>
            </ul>
        </>
    )
}

function Footer(){

    return(
        <>
            <h3>I am footer of Strike platform</h3>
        </>
    )
}

function App(){

    return(
        <>
            <Header/> 
            <Main/> 
            <Footer/>
        </>
    )
}


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App/>);
