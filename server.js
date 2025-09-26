//Always import at the top
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import connectDb from './db/ConnectDb.js';
connectDb();
import authRouter from './routes/authRoutes.js';

//power up 
const app = express();
dotenv.config();

//middleware
app.use(cors());
app.use(cookieParser());
app.use(express.json());

app.use('/api/auth' , authRouter) 

app.get('/' , (req , res) => {
    res.send("API is running....");
})

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

