import { useStore } from "../store";


function Header(){

    const userName = useStore((state)=>state.user);
    const setUser = useStore((obj)=>obj.setUser);

    return(
        <>
        <h2>I am the Header</h2>
        <h3>Display the username: {userName}</h3>
        <button onClick={setUser}>ChangeName</button>
        </>
    )
}

export default Header;