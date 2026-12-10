import express from 'express'
import {products} from './data.js'

const app = express();
app.use(express.json());

// app.get("/products", (req,res) => {
//     const body = req.body;
//     for(let i = 0;i < products.length;i++)
//     {
//         if(products[i].id == body.id){
//             res.json(products[i]);
//         }
//     }
//     res.send("Data not found");
// })


// query parameter
// app.get("/products",(req,res) => {
//     const Price = req.query.price;
//     let arr = [];
//     for(let i = 0;i < products.length;i++)
//     {
//         if(products[i].price >= Price){
//             arr.push(products[i]);
//         }
//     }
//     res.json(arr);
// })

// app.get("/products",(req,res) => {
//    const price = req.query.price;
   
//    const FilterDtata = products.filter((p) => p.price >= price);
//    res.json(FilterDtata);
// });


// route parameter
app.get(`/products/:id`,(req,res) => {
    // const index = req.params.id;
    // res.json(products[index-1]);

    const id = req.params.id;

    const p = products.find((p1) => p1.id == id);

    if(p){
        res.json(p);
    }
    else{
        res.send("Product not found");
    }
})

app.patch("/products",(req,res) => {
    const data = req.body;

    const fetchProduct = products.find((P) => P.id == data.id);
    if(fetchProduct){
        Object.assign(fetchProduct,data);
        res.send("Updation completed");
    }
    else{
        res.send("Product doesn't exist");
    }

})

app.put("/products",(req,res) => {
    const data = req.body;

    const ReplaceAll = products.findIndex((p) => p.id == data.id);
    
    if(ReplaceAll>=0){
        products[ReplaceAll] = data;
        res.send("Data Fully Replaced!");
    }else {
        res.send("Data not found");
    }
})

app.post("/products",(req,res) => {
    products.push(req.body);
    res.json(req.body);
})

app.delete("/products/:id",(req,res) => {
    const id = req.params.id;
    const index = products.findIndex((p1) => p1.id == id);

    if(index>=0){
        const p = products.splice(index,1);
        res.json(p);
    }
    else{
        res.send("Ptoduct Not found!");
    }
})

// app.get("/products",(req,res) => {
//     const {price,rating,category,brand,instock} = req.query;

//     let filterData = products;

//     if(price){
//         filterData = filterData.filter((p) => p.price>=price);
//     }
//     if(rating){
//         filterData = filterData.filter((p) => p.rating>=rating);
//     }
//     if(category){
//         filterData = filterData.filter((p) => p.category==category);
//     }
//     if(brand){
//         filterData = filterData.filter((p) => p.brand==brand);
//     }
//     if(instock){
//         const isInstock = instock === "true";
//         filterData = filterData.filter((p) => p.inStock===isInstock);
//     }

//     res.json(filterData);
// })

app.listen(3000,()=>{
    console.log("I am listening at port 3000");
});