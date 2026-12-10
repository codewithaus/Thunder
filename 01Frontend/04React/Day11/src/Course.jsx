import { Outlet } from "react-router";

function Course(){

    return(
        <>
        <h1>I am the Header</h1>
        <Outlet></Outlet>
        <h2>I am the Footer</h2>
        </>
    )
}

export default Course;