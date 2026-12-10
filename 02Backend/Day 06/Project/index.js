import express from "express"
import {movies} from "./data.js"

const app = express();
app.use(express.json());

app.use("/movies",(req,res,next) => {
    console.log(req.method,req.url);
    next();
});

const adminMiddleware = (req,res,next) => {
    const admin = req.headers.role;
    if(admin === "admin"){
        next();
    }
    return res.status(403).json({message:"Only admins can Delete movies"});
};

// Welcome to landing page
app.get('/',(req,res) => {
    res.send("Movie API is Running");
})

// Get all movies
app.get("/movies",(req,res) => {
    // Query checking
    const allowedQueries = [
        "genre",
        "language",
        "rating",
        "releaseYear",
        "availableOnOTT",
        "search"
    ]
    // Filter Movies Using Query Parameters
    const {genre,language,rating,releaseYear,availableOnOTT,search} = req.query;

    const receivedQueries = Object.keys(req.query);
    const invalidQueries = receivedQueries.find((query) => !allowedQueries.includes(query));

    if(invalidQueries){
        return res.status(400).send(`wrong query input "${invalidQueries}"`);
    }


    let filteredData = movies; //If user don't request for "filteredData" in that case the whole movie will be send as response only if the user asked only for whole movies 
    // Handling genre
    if(genre){
        filteredData = filteredData.filter((p) => p.genre === genre);
    }

    // Handling language
    if(language){
        filteredData = filteredData.filter((p) => p.language === language);
    }

    // Handling rating
    if(rating){
        if(Number.isNaN(Number(rating))){
            return res.status(400).send("Rating must be a number");
        }
        const Rating = Number(rating);
        filteredData = filteredData.filter((p) => p.rating >= Rating);
    }

    // Handling releaseYear
    if(releaseYear){
        if(Number.isNaN(Number(releaseYear))){
            return res.status(400).send("Year must be a number");
        }
        const ReleaseYear = Number(releaseYear);
        filteredData = filteredData.filter((p) => p.releaseYear === ReleaseYear);
    }

    // Handling availableOnOTT
    if(availableOnOTT){
        if(availableOnOTT !== "true" && availableOnOTT !== "false"){
            return res.status(400).send(`invalid availableOnOTT value it should only contain true or false!`);
        }
        const availableOnOTTValue = availableOnOTT === "true";
        filteredData = filteredData.filter((p) => p.availableOnOTT === availableOnOTTValue);
    }

    // Handling search query
    if(search){
        filteredData = filteredData.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));
    }



    // Now sending Response
    if(filteredData.length === 0){
        return res.status(404).send("Movie not found");
    }

    return res.json(filteredData);
})

// select movies by id
app.get("/movies/:id",(req,res) => {
    const index = req.params.id;
    
    const result = movies.find((p) => p.id == index);
    if(result){
        res.json(result);
    }
    else{
        res.status(404).json({message: "Movie not found"});
    }
})


// Create New Movie
app.post("/movies",(req,res) => {
    const data = req.body;

    // Required fields
    if(!data.title || !data.genre || !data.language){
        return res.status(400).json({message: "Required fields are missing"});
    }

    // Data type
    if(typeof data.title !== "string"){
        return res.status(400).json({message: "Title must be a string"});
    }
    if(typeof data.rating !== "number"){
        return res.status(400).json({message: "rating must be a number"});
    }
    if(typeof data.availableOnOTT !== "boolean"){
        return res.status(400).json({message: "availableOnOTT must be a boolean value"});
    }

    // Value validation
    if(data.rating <= 0 || data.rating > 5){
        return res.status(400).json({message: "Rating must be between 0 and 5"});
    }

    // Id validation
    if(typeof data.id !== "number"){
        return res.status(400).json({message: "id must be a number"});
    }
    
    const idExists = movies.some((movie) => movie.id === data.id);
    if(idExists){
        return res.status(400).json({message: "id already exist try unique one"});
    }

    movies.push(data);
    res.status(201).json({
        message: "Movie created successfully!",
        movie: data
    })
})


// Update Movie Using PATCH
app.patch("/movies/:id",(req,res) => {
    const ID = Number(req.params.id);
    const data = req.body;

    if("id" in data){
        return res.status(400).json({message:"Id cannot be updated"});
    }

    // Id validation
    if(Number.isNaN(ID)){
        return res.status(400).json({message: "id must be a number"});
    }

    const idExists = movies.some((movie) => movie.id === ID);
    if(!idExists){
        return res.status(404).json({message: "movie not found"});
    }

    // find data
    const Result = movies.find((movie) => movie.id === ID);
    Object.assign(Result,data);

    // Sending response
    res.json({message: "Movie updated successfully", movie: Result});


})


// Replace Movie Using PUT
app.put("/movies/:id",(req,res) => {
    const ID = Number(req.params.id);
    const data = req.body;

    if("id" in data){
        return res.status(400).json({message:"Id cannot be updated"});
    }

    // Id validation
    if(Number.isNaN(ID) || ID <= 0){
        return res.status(400).json({message: "id must be a number or should be greater than '0'"});
    }

    const idExists = movies.some((movie) => movie.id === ID);
    if(!idExists){
        return res.status(404).json({message: "movie not found"});
    }

    movies[ID-1] = {
        id:ID,
        movie:data
    }
    res.json({message: "Movie replaced successfully",Updated: movies[ID-1]});

})


// Delete Movie
app.delete("/movies/:id",adminMiddleware,(req,res) => {
    const ID = Number(req.params.id);

    if(Number.isNaN(ID)){
        return res.status(400).json({message: "id must be a number"});
    }

    const idExists = movies.some((movie) => movie.id === ID);
    if(!idExists){
        return res.status(404).json({message: "movie not found"});
    }

    // Find index
    const index = movies.findIndex((movie) => movie.id === ID);

    // Delete
    const deleteMovie = movies.splice(index,1);
    return res.json({message:"Movie Deleted successfully",movie: deleteMovie});
});


app.listen(3000,() => {
    console.log("I am listening");
})