import express from "express";
import mongoose from "mongoose";
import Customer from "./buildSchema.js";
import Users from "./data.js";

const app = express();

await mongoose.connect("mongodb://kishancpp1_db_user:J0Vt9NxT3JrIdM04@ac-jbwiac9-shard-00-00.8ya3cjd.mongodb.net:27017,ac-jbwiac9-shard-00-01.8ya3cjd.mongodb.net:27017,ac-jbwiac9-shard-00-02.8ya3cjd.mongodb.net:27017/Agamemnon?ssl=true&replicaSet=atlas-sw489e-shard-0&authSource=admin&appName=Cluster0");

app.use(express.json());

// create a customer
app.post("/customer",async (req,res) => {
   const customer = await Customer.create(req.body);
   res.json({
    message: "User created successfully",
    cutsomer: customer
   });
})

// create customer in bulk
app.post("/customer/bulk",async (req,res) => {
   const customer = await Customer.insertMany(Users);
   res.json({
    message: "User created successfully",
    cutsomer: customer
   });
})

// get info of all the customer
app.get("/customer",async (req,res) => {
   const customer =  await Customer.find();
   res.json({
    message: "All user inforation is here",
    cutsomer: customer
   });
})

// Filter
app.get("/customer/filter",async (req,res) => {
   // const {city,accountType} = req.query;
  const customer = await Customer.find(req.query);

  res.json(customer);
});


// fetch particular customer information on the basis of account Number
app.get("/customer/:accountNumber",async (req,res) => {
   const Account_Num = req.params.accountNumber;
   const customer = await Customer.findOne({accountNumber: Account_Num});

   if(!customer){
      res.json({message:"customer doesn't exist"})
   }else{
      res.json({
      message:"Customer found",
      customer: customer
   });
   }
})



// Delete customer on the basis of account Number
app.delete("/customer/:accountNumber",async (req,res) => {
   const Account_Num = req.params.accountNumber;
   const customer = await Customer.findOneAndDelete({accountNumber: Account_Num});

   if(!customer){
      res.json({message:"customer doesn't exist"})
   }else{
      res.json({
      message:"Customer deleted",
      customer: customer
   });
   }

})


// Update city of the user
app.patch("/customer/:accountNumber",async (req,res) => {
   const {city,age} = req.body;
   const user = await Customer.findOneAndUpdate({accountNumber: req.params.accountNumber},
                                                {
                                                   $set: {city: city, age:age}
                                                },
                                                {new:true});
   // (filter, update,{new:true})
   res.json(user);
});


// Balance updation
app.patch("/customer/deposit/:accountNumber",async (req,res) => {
   const {balance} = req.body;

   const user = await Customer.findOne({accountNumber:req.params.accountNumber});
   user.balance += balance;
   await user.save();

   res.json(user);
})

app.patch("/customer/withdraw/:accountNumber",async (req,res) => {
   const {balance} = req.body;

   const user = await Customer.findOne({accountNumber:req.params.accountNumber});

   if(user.balance>=balance){
      user.balance -= balance;
      await user.save();
      res.json(user);
   }
   else{
      res.json({
         message: "Insufficient Balance"
      })
   }
})



// app.patch("/customer/:accountNumber/:city",async (req,res) => {
//    const data = req.params;
//    const customer = await Customer.findOne({accountNumber:data.accountNumber});
//    customer.city = data.city;
//    await customer.save();

//    res.json({
//       message: "User updated successfully",
//       customer
//    });
// })



app.listen(3000,()=>{
    console.log("Server is at port 3000");
});