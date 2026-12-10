import { useStore } from "../store";

function Body(){

    const number = useStore((obj)=>obj.number);  
    const setNumber = useStore((obj)=>obj.setNumber);
    const userList = useStore((obj)=>obj.UserProfile);
    const setUser = useStore((obj)=>obj.setUser);

    return(
        <>
        <h2>I am the Body</h2>
        <h3>I will display number: {number}</h3>
        <button onClick={()=>setNumber(5)}>IncreaseNumber</button>
        <h3>List: {userList}</h3>
        <button onClick={()=>setUser(",Mango")}>Add</button>
        </>
    )
}

export default Body;