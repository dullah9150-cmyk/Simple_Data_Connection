import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;
const MONGODB_URL = process.env.MONGODB_URL;

app.use(express.json());

const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URL);
    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Error connecting to MongoDB:", error.message);
    process.exit(1);
  }
};

connectDB();


const Userschema =new mongoose.Schema({
    name:String,    
    age:Number,
    city:String,
})
const User = mongoose.model('users',Userschema);

app.get('/users',async(req,res)=>{
    try {
        const usersData = await User.find();    
        res.json(usersData);
    } catch (error) {           

        res.status(500).json({message:error.message});
    }           
})