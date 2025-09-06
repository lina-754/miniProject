require('dotenv').config();
const mongoose = require('mongoose');
const { connectDB } = require('./config/connDB');
const { app } = require('./server');


connectDB();

mongoose.connection.once('connected', () => {
    console.log("MongoDB connected...");
    app.listen(process.env.PORT, () =>
        console.log(` Server running on port ${process.env.PORT}...`)
    );
});

mongoose.connection.on('error', (err) => {
    console.error("MongoDB Error:", err);
});
