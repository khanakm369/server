import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config();

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
            .then(() => {
                console.log("MongoDB connected successfully");
            })
            .catch((error) => {
                console.error("Error while connecting to MongoDb", error);
            })
    }
    catch(error)
    {
        console.log("Error while connecting to MongoDB", error);
    }
}

export default connectDb;