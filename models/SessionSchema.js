const mongoose = require('mongoose');
const Session = new mongoose.Schema({
    username: {
        type: String,
        required: true},
    token: {
        type: String,
        required: true},
    role: { 
        type: String, 
        enum: ["user", "admin"], 
        default: "user"},
    createdAt: {
        type: Date, 
        default: Date.now, 
        expires: '1h'}
})
const SessionData = mongoose.model('Session',Session);
module.exports = {SessionData};