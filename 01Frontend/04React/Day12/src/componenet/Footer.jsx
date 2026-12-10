import { useStore } from "../store";

function Footer(){

    const Count = useStore((obj)=>obj.count);
    const setCount = useStore((obj)=>obj.setCount);

    return(
        <>
        <h2>I am bottom of it: {Count}</h2>
        <button onClick={setCount}>IncreaseCount</button>
        </>
    )
}

export default Footer;