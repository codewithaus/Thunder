import { useState } from "react";


function Cart(){

    const [foodItem, setFoodItem] = useState(["Apple ", "Orange ", "Banana "]);

    function increment(){
        setFoodItem([...foodItem, "Mango "]);

        // foodItem.push("Mango ");
        // const newArr = [...foodItem];
        // setFoodItem(newArr);
    }

    return(
        <>
            <h1>My food Items:</h1>
            <ul>
                {
                    foodItem.map((food) => <li key={food}>{food}</li>)
                }
            </ul>
            <button onClick={increment}>Increment</button>
        </>
    )
}

export default Cart;