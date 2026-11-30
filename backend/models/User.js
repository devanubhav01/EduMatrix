// IMPORT MONGOOSE

const mongoose = require("mongoose");


// CREATE USER SCHEMA

const userSchema = new mongoose.Schema({

    // USER NAME

    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 2
    },


    // USER EMAIL

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },


    // USER PASSWORD

    password: {
        type: String,
        required: true,
        minlength: 8
    },


    // USER ROLE

    role: {

        type: String,

        enum: ["user", "admin"],

        default: "user"

    }

}, {
    timestamps: true
});


// CREATE USER MODEL

const User = mongoose.model("User", userSchema);


// EXPORT USER MODEL

module.exports = User;