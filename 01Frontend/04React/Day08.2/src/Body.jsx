import Card from "./Card.jsx"


const items = [
    {id:1,name:"Apple",price:200},
    {id:2,name:"Orange",price:100},
    {id:3,name:"Tinde",price:20},
    {id:4,name:"Mutton",price:800},
    {id:5,name:"Egg",price:300},
    {id:6,name:"Paneer",price:200},
    {id:7,name:"Milk",price:100}
]


function Body(){


    return(
        <>
            <h1>We have all the items here in blinkit</h1>
            <ul>
                <li>Electronics</li>
                <li>Beauty</li>
                <li>Fruits</li>
                <li>Vegetables</li>
            </ul>
            <div style={{display:"flex", justifyContent:"center", alignItems:"center", gap:"10px", flexWrap:"wrap"}}>
                {
                    items.map((obj) => {
                        return <Card item={obj}></Card>
                    })
                }
            </div>
        </>
    );
}

export default Body;