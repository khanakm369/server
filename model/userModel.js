import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String, required: true
    },
    email : {
        type: String, required: true,  unique: true
    },
    password: {
        type: String, required: true
    },
    verifyOTP: {
        type: String, default: ''
    },

    verifyOTPExpiry: {
        type: Number,  default: 0   
    },
    isAccountVerified: {
        type: Boolean, default: false
    },
    resetOTP: {
        type: String, default: ''
    },
    resetOtpExpiriedAt: {
        type: Number, default: 0
    }
})
// This is used to register the model in schema
const userModel = mongoose.models.user || mongoose.model('user' , userSchema , "deto" );

export default userModel;