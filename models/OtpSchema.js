const mongoose = require('mongoose');
const otp = new mongoose.Schema({
    email:{
        type:String,
        required:true
    },
    otp:{
        type:Number,
        required:true
    },
    createdAt: {
        type: Date, 
        default: Date.now,
        expires:300
    }
})
const otpData = mongoose.model('otp', otp);
module.exports = {otpData};