// IMPORT USER MODEL
const User = require("../models/User");

// TEST INVALID ROLE
const testInvalidRole = async () => {

    try {

        const testUser = new User({

            name: "Test User",

            email: "testrole@gmail.com",

            password: "password123",

            role: "superadmin"

        });

        // SAVE USER
        await testUser.save();

        console.log("User created successfully");

    } catch (error) {

        console.log("Error Name:", error.name);

        console.log("Error Message:", error.message);

    }

};

// RUN TEST
testInvalidRole();