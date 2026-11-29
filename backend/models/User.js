// IMPORT MONGOOSE

const mongoose = require("mongoose");


// CREATE USER SCHEMA

const userSchema = new mongoose.Schema({

    // USER NAME

    name: {
        type: String,
        required: true,
        trim: true
    },


    // USER EMAIL

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },


    // USER PASSWORD

    password: {
        type: String,
        required: true
    }

}, {
    timestamps: true
});


// CREATE USER MODEL

const User = mongoose.model("User", userSchema);


// EXPORT USER MODEL

module.exports = User;