import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import userModel from '../model/userModel.js';
import transporter from '../db/NodeMailer.js';


const register = async (req , res) => {

    const { name , email , password} = req.body;

    if(!name || !email || !password) 
    {
        return res.status(400).json({ message : "Please fill all the fields"});
    }

    try {

        const existingUser = await userModel.findOne({ email });

        if(existingUser) {
            return res.status(400).json({ success: false , message : "User already exists"});
        }

        const hashedPassword = await bcrypt.hash(password , 10);

        const newUser = new userModel({ name , email , password : hashedPassword});
        await newUser.save();

        const token = jwt.sign({ userId : newUser._id} , process.env.JWT_SECRET , { expiresIn : '1d'});

        //now after generating the token we will send it to the user along with a token so it send we use respose as res

        res.cookie('token' , token , {
            httpOnly : true,
            secure : process.env.NODE_ENV === 'production',
            sameSite : process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge : 7 * 24 * 60 * 1000 //1 day
        })

        //lets send an email
        const mainOption = {
            from: process.env.SENDER_EMAIL,
            to: newUser.email,
            subject: "Welcome to our App",
            text: `Hello ${newUser.name},\n\nThank you for registering on our app! We're excited to have you on board.\n\nBest regards,\nThe Team`
        }

        await transporter.sendMail(mainOption);

        return res.status(201).json({ success: true , message : "User registered successfully" , token });

    } catch(error) {
        return res.status(500).json({ message : "Error while registering user"});
    }
}

const login = async (req , res) => {

    const { email , password } = req.body;

    if(!email || !password) {
        return res.status(400).json({ message : "Please fill all the fields"});
    }

    try {
        const existingUser = await userModel.findOne({ email });
        if(!existingUser) {
            return res.status(400).json({ message : "User does not exist"});
        }
        const isPasswordCorrect = await bcrypt.compare(password , existingUser.password);
        if(!isPasswordCorrect) {
            return res.status(400).json({ message : "Invalid credentials"});
        }
        const token = jwt.sign({ userId : existingUser._id} , process.env.JWT_SECRET , { expiresIn : '1d'});
        res.cookie('token' , token , {
            httpOnly : true,
            secure : process.env.NODE_ENV === 'production',
            sameSite : process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge : 7 * 24 * 60 * 1000 //1 day
        })
        return res.status(200).json({ success: true , message : "User logged in successfully" , token });
    } catch(error) {
        return res.status(500).json({ message : "Error while logging in user"});
    }
}

const logout = async (req , res) => {
    res.cookie('token' , '' , {
        httpOnly : true,
        secure : process.env.NODE_ENV === 'production',
        sameSite : process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        expires : new Date(0)
    });
    return res.status(200).json({ success: true , message : "User logged out successfully"});
}

export  { register , login , logout };