// IMPORT USER MODEL
const User = require("../models/User");

// CREATE USER WITHOUT ROLE
const testUser = new User({

    name: "Default Role User",

    email: "defaultrole@gmail.com",

    password: "password123"

});

// DISPLAY DEFAULT ROLE
console.log("Assigned Role:", testUser.role);