import mongoose from "mongoose";

export const connectDB = async()=>{
    try {
        //Accessed MONGO_URI from .env using process.env method
        
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to MongoDB Atlas Successfully")
    } catch (error) {
        console.log("Error Connecting to MongoDB Atlas")
    }
}