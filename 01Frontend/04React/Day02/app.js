
// JSX
// const element = <h1>Hello Coder Army</h1>;
// const element2 = <div>I am the best</div>;

// const element3 = <>
//     <h1>Hello Coder Army</h1>
//     <div>I am the best</div>
//     {element}
//     {element2}
// </>


// React componenet: function will only return JSX
// number, string, array: Inko display kar deta hai
// true, false, null: Ismein error nahi dega, lekin kuch display bhi nhi hoga
// Object: Error de dega
// function App(){
//     // code likh do in js like structure
//     let isLoggedIn = true;

//     return <h1>Hello coder army{isLoggedIn?<h2>Log Out</h2>:<h2>Login</h2>}</h1>
// }


function Hello(props){


    return <>
        <h3>Hello {props.name} and Your age is: {props.age}</h3>
        <h4>{props.children}</h4>
    </>
}

// const element = Hello({name: "Kishan", age: 17});
const element = <Hello name={"Rohit"} age={20}>kasjhduewghb</Hello>

// const root = document.getElementById("root");
// ReactDOM.render(element,root);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(element);