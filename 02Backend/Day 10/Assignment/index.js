import express from "express";
import mongoose from "mongoose";
import { Products } from "./Products_100.js";
import Product from "./productSchema.js";
import Users from "../MongooseLearning/data.js";


const app = express();
await mongoose.connect("mongodb://kishancpp1_db_user:J0Vt9NxT3JrIdM04@ac-jbwiac9-shard-00-00.8ya3cjd.mongodb.net:27017,ac-jbwiac9-shard-00-01.8ya3cjd.mongodb.net:27017,ac-jbwiac9-shard-00-02.8ya3cjd.mongodb.net:27017/Agamemnon?ssl=true&replicaSet=atlas-sw489e-shard-0&authSource=admin&appName=Cluster0");

app.use(express.json());

// Create product
app.post("/products",async (req,res) => {
    const product = await Product.create(req.body);
    res.status(201).json({
        message:"product created successfully",
        product
    });
})

// Create multiple products
app.post("/products/bulk",async (req,res) => {
    const product = await Product.insertMany(Products);
    res.json({
        message:"Products created successfully",
        product
    })
})

// Get all products
app.get("/products",async (req,res) => {
    const product = await Product.find();
    res.json(product);
})

// Get product by MongoDB id
app.get("/products/id/:id",async (req,res) => {
    const product = await Product.findById(req.params.id);
    res.json(product);
})

// Get product by slug
app.get("/products/slug/:slug",async (req,res) => {
    const product = await Product.findOne({
        slug:req.params.slug
    });
    res.json(product);
})

// Update product by slug
app.patch("/products/slug/:slug",async (req,res) => {
    const product = await Product.findOneAndUpdate(
        {slug:req.params.slug},
        {$set: req.body},
        {new:true, runValidators: true}
    );

    res.json({
        message:"Updated Successfully",
        product
    });
})

// Delete product by slug
app.delete("/products/slug/:slug",async (req,res) => {
    const product = await Product.findOneAndDelete(req.params);
    res.json({
        message:"Product deleted successfully",
        product
    });
})






// PART 2: Search and Filter APIs
// Search products by brand
app.get("/products/search/brand",async(req,res) => {
    const brand = req.query.brand;
    if(!brand){
        return res.status(400).json({message:"Brand query param is required"})
    }

    const product = await Product.find({
        brand: {$regex: new RegExp(`^${brand}$`, "i")}
    });
    if(product.length === 0){
        return res.status(404).json({message: "Product not found"});
    }
    else{
       return res.json({
        message: "Product found",
        product
        });
    } 
})

// Search products by category
app.get("/products/search/category",async(req,res) => {
    const category = req.query.category;
    if(!category){
        return res.status(400).json({message:"Category query param is required"})
    }

    const product = await Product.find({
        category: {$regex: new RegExp(`^${category}$`, "i")}
    });
    if(product.length === 0){
        return res.status(404).json({message: "Product not found"});
    }
    else{
       return res.json({
        message: "Product found",
        product
        });
    } 
})

// Search available products
app.get("/products/search/available",async (req,res) => {
    const available = req.query.available === "true";

    const product = await Product.find({isAvailable: available});
    if(product.length === 0){
        return res.status(404).json({message: "Product not found"});
    }
    else{
       return res.json({
        message: "Product found",
        product
        });
    }
})

// Search out-of-stock products
app.get("/products/search/out-of-stock",async (req,res) => {
    const product = await Product.find({stock:0});
    if(product.length === 0){
        return res.status(404).json({message: "Product not found"});
    }
    else{
       return res.json({
        message: "Product found",
        product
        });
    }
})

// Search products by brand and category
app.get("/products/search/brand-category",async (req,res) => {
    const {brand,category} = req.query;
    const product = await Product.find({
        $and: [
            {brand: {$regex: new RegExp(`^${brand}$`, "i")}},
            {category: {$regex: new RegExp(`^${category}$`, "i")}}
        ]
    });
    if(product.length === 0){
        return res.status(404).json({message: "Product not found"});
    }
    else{
       return res.json({
        message: "Product found",
        product
        });
    }
})

// Search products by brand OR category
app.get("/products/search/brand-or-category",async (req,res) => {
    const {brand,category} = req.query;
    const product = await Product.find({
        $or: [
            {brand: {$regex: new RegExp(`^${brand}$`, "i")}},
            {category: {$regex: new RegExp(`^${category}$`, "i")}}
        ]
    });
    if(product.length === 0){
        return res.status(404).json({message: "Product not found"});
    }
    else{
       return res.json({
        message: "Product found",
        product
        });
    }
})

// Products with price greater than amount
app.get("/products/search/price-greater-than",async(req,res) => {
    const Price = parseInt(req.query.amount);
    const product = await Product.find({
        price: {$gt: Price}
    });
    if(product.length === 0){
        return res.status(404).json({message: "Product not found"});
    }
    else{
       return res.json({
        message: "Product found",
        product
        });
    }
})

// Products with price less than amount
app.get("/products/search/price-less-than",async(req,res) => {
    const Price = parseInt(req.query.amount);
    const product = await Product.find({
        price: {$lte: Price}
    });
    if(product.length === 0){
        return res.status(404).json({message: "Product not found"});
    }
    else{
       return res.json({
        message: "Product found",
        product
        });
    }
})

// Products with price between min and max
app.get("/products/search/price-between",async(req,res) => {
    const min = parseInt(req.query.min);
    const max = parseInt(req.query.max);
    const product = await Product.find({
        price: {
            $gt: min,
            $lt: max
        }
    });
    if(product.length === 0){
        return res.status(404).json({message: "Product not found"});
    }
    else{
       return res.json({
        message: "Product found",
        product
        });
    }
})

// Products with rating greater than given value
app.get("/products/search/rating",async (req,res) => {
    const Rating = parseInt(req.query.rating);
    const Review = parseInt(req.query.review);

    // with review
    if(Review){
        const product = await Product.find({
        rating:{
            $gt: Rating
        },
        "reviews.rating":{
            $gt: Review
        }
    });
    if(product.length === 0){
        return res.status(404).json({message: "Product not found"});
    }
    else{
       return res.json({
        message: "Product found",
        product
        });
    }
    }

    // without review
    const product = await Product.find({
        rating:{
            $gt: Rating
        },
    });
    if(product.length === 0){
        return res.status(404).json({message: "Product not found"});
    }
    else{
       return res.json({
        message: "Product found",
        product
        });
    }
})

// Products from multiple categories
app.get("/products/search/categories",async (req,res) => {
    const categories = req.query.categories.split(",");

    const product = await Product.find({
        category:{
            $in: categories
        }
    })
    if(product.length === 0){
        return res.status(404).json({message: "Product not found"});
    }
    else{
       return res.json({
        message: "Product found",
        product
        });
    }
})
// Products not from given category
app.get("/products/search/not-category",async (req,res) => {
    const category = req.query.category;

    const product = await Product.find({
        category: {
            $ne: category
        }
    })
    if(product.length === 0){
        return res.status(404).json({message: "Product not found"});
    }
    else{
       return res.json({
        message: "Product found",
        product
        });
    }
})

// Search product by name
app.get("/products/search/name",async (req,res) => {
    const Name = req.query.name;

    const product = await Product.find({
        name:{
            $regex: Name,
            $options: "i"  //ignore uppercase and lowercase
        }
    })
    if(product.length === 0){
        return res.status(404).json({message: "Product not found"});
    }
    else{
       return res.json({
        message: "Product found",
        product
        });
    }
})






// Part 3: Sorting and Pagination APIs
// Sort products by price low to high
app.get("/products/sort/price-asc",async (req,res) => {
    const product = await Product.find().sort({price:1});
    if(product.length === 0){
        return res.status(404).json({message: "Product not found"});
    }
    else{
       return res.json({
        message: "Product found",
        product
        });
    }
})

// Sort products by price high to low
app.get("/products/sort/price-desc",async (req,res) => {
    const product = await Product.find().sort({price:-1});
    if(product.length === 0){
        return res.status(404).json({message: "Product not found"});
    }
    else{
       return res.json({
        message: "Product found",
        product
        });
    }
})

// Sort products by rating high to low
app.get("/products/sort/rating-desc",async (req,res) => {
    const product = await Product.find().sort({rating:-1});
    if(product.length === 0){
        return res.status(404).json({message: "Product not found"});
    }
    else{
       return res.json({
        message: "Product found",
        product
        });
    }
})

// Get top 5 expensive products
app.get("/products/top/expensive",async (req,res) => {
    const product = await Product.find().sort({price: -1}).limit(5);
    if(product.length === 0){
        return res.status(404).json({message: "Product not found"});
    }
    else{
       return res.json({
        message: "Product found",
        product
        });
    }
})

// Pagination API
app.get("/products/pagination",async (req,res) => {
    const page = parseInt(req.query.page);
    const limit = parseInt(req.query.limit);
    const skip = (page-1)*limit;

    const product = await Product.find().skip(skip).limit(limit);
    if(product.length === 0){
        return res.status(404).json({message: "Product not found"});
    }
    else{
       return res.json({
        message: "Product found",
        product
        });
    }
})






// Part 4: Stock, Tags, Reviews
// Increase product stock
app.patch("/products/:slug/stock/increase",async (req,res) => {
    const target = req.params.slug;
    const quantity = parseInt(req.body.quantity);

    const product = await Product.findOneAndUpdate(
        {slug: target},
        {
            $inc: {stock: quantity}
        },
        {new:true}
    );
    if(!product){
        return res.status(404).json({message: "Product not found"});
    }
    else{
        return res.json({
        message: "Product found",
        product
        });
    }
    
})

// Decrease product stock
app.patch("/products/:slug/stock/decrease",async (req,res) => {
    const target = req.params.slug;
    const quantity = parseInt(req.body.quantity);

    const product = await Product.findOne(
        {slug: target},
    );
    if(!product){
        return res.status(404).json({message: "Product not found"});
    }
    if(product.stock < quantity){
        return res.status(400).json({
            message: "Not enough stock"
        })
    }
    if(product.stock >= quantity){
        product.stock -= quantity;
    }
    if(product.stock === 0){
        product.isAvailable = false;
    }
    await product.save();

        return res.json({
        message: "Stock Updated successfully",
        product
        });
    
})

//  Add tag to product
app.patch("/products/:slug/tags",async (req,res) => {
    const tags = req.body.tags;
    const slug = req.params.slug;

    const product = await Product.findOneAndUpdate(
        {slug: slug},
        {
            $addToSet:{tags:tags}
        },
        {new:true} 
    )
    if(!product){
        return res.status(400).json({
            message:"Product doesn't exist"
        });
    }else{
        res.json({
            message:"Product updated successfully",
            product
        })
    }
})

// Remove tag from product
app.patch("/products/:slug/tags/remove", async (req,res) => {
    const tags = req.body.tags;
    const slug = req.params.slug;

    const product = await Product.findOneAndUpdate(
        {slug: slug},
        {
            $pull:{tags:tags}
        },
        {new:true} 
    )
    if(!product){
        return res.status(400).json({
            message:"Product doesn't exist"
        });
    }else{
        res.json({
            message:"Product updated successfully",
            product
        })
    }
})

// Add review to product
app.patch("/products/:slug/reviews",async (req,res) => {
    const review = req.body;
    const slug = req.params.slug;

    const product = await Product.findOneAndUpdate(
        {slug:slug},
        {
            $push: {reviews:review}

        },
        {
            new:true,
            runValidators:true
        }
    );
    if(!product){
        return res.status(400).json({
            message:"Product doesn't exist"
        });
    }else{
        res.json({
            message:"Product updated successfully",
            product
        })
    }
})







// Extra Challenge APIs
app.get("/products/:slug/reviews",async (req,res) => {
    const slug = req.params.slug;
    const product = await Product.findOne({
        slug:slug
    });
    if(!product){
        return res.status(400).json({
            message:"Product doesn't exist"
        });
    }
    else{
        res.json(product.reviews);
    }
})

app.patch("/products/:slug/reviews/remove-last",async(req,res) => {
    const slug = req.params.slug;
    const product = await Product.findOne({
        slug:slug
    });
    if(!product)
    {
        return res.status(400).json({
            message:"Product doesn't exist"
        });
    }
    else{
        product.reviews.pop();
        await product.save();
        res.json({
            message:"Removed successfully",
            product
        })
    }
})

app.patch("/products/:slug/discount",async (req,res) => {
    const slug = req.params.slug;
    const discount = req.body.discount;
    const product = await Product.findOne({
        slug:slug
    });
    if(!product)
    {
        return res.status(400).json({
            message:"Product doesn't exist"
        });
    }
    else{
        product.discount = discount;
        await product.save();
        res.json({
            message:"Fine!",
            product
        })
    }
})

app.get("/products/search/discounted",async (req,res) => {
    const product = await Product.find({
        discount: {$gt: 0}
    });
    if(product.length === 0){
        return res.status(400).json({
            message:"Product doesn't exist"
        }); 
    }
    res.json(product)
})

app.get("/products/stats/category-count",async (req,res) => {
    const product = await Product.aggregate([
        {
            $group: {
                _id: "$category",
                count: {$sum:1}
            }
        },
        {
            $project:{
                _id:0,
                category:"$_id",
                count:1
            }
        }
    ]);

    res.json(product);
})




app.use((req,res) => {
    res.status(404).json({
        message:"Route not found"
    });
});

app.listen(3000,()=>{
    console.log("Server listening at port 3000");
})