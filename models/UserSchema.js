const mongoose = require('mongoose');
username, email, password, role, firstName, lastName
const Users =  new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ["user", "admin"], 
        default: "user"
    },
    firstName:  {
        type: String,
        default: null
    },
    lastName: {
        type: String,
        default: null
    },
    phoneNumber: {
        type: String,
        default: null
    },
    address:  {
        type: String,
        default: null
    },
    passwordResetToken: {
        type: String,
        default: null
    },
    passwordResetTokenExpiry:{
        type: Date,
        default: null
    },
    otp: {
        type: String,
        default: null
    },
    otpExpiry:{
        type: Date,
        default: null
    }
})
const usersData = mongoose.model('Users',Users);
module.exports = {usersData};