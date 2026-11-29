// IMPORT EXPRESS

const express = require("express");


// CREATE ROUTER

const router = express.Router();


// SIGNUP REQUEST VALIDATION MIDDLEWARE

function validateSignup(req, res, next) {

    // CHECK REQUEST BODY

    if (
        !req.body ||
        typeof req.body !== "object" ||
        Array.isArray(req.body)
    ) {

        return res.status(400).json({

            success: false,

            message: "Invalid request body"

        });

    }


    // GET USER DETAILS

    const { name, email, password } = req.body;


    // CREATE VALIDATION ERRORS ARRAY

    const errors = [];


    // CHECK REQUIRED FIELDS

    if (
        typeof name !== "string" ||
        name.trim() === ""
    ) {

        errors.push("Name is required");

    }


    if (
        typeof email !== "string" ||
        email.trim() === ""
    ) {

        errors.push("Email is required");

    }


    if (
        typeof password !== "string" ||
        password.trim() === ""
    ) {

        errors.push("Password is required");

    }


    // CHECK NAME LENGTH

    if (
        typeof name === "string" &&
        name.trim() !== "" &&
        name.trim().length < 2
    ) {

        errors.push("Name must contain at least 2 characters");

    }


    // CHECK EMAIL FORMAT

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (
        typeof email === "string" &&
        email.trim() !== "" &&
        !emailRegex.test(email.trim())
    ) {

        errors.push("Please provide a valid email address");

    }


    // CHECK PASSWORD LENGTH

    if (
        typeof password === "string" &&
        password.trim() !== "" &&
        password.length < 8
    ) {

        errors.push("Password must contain at least 8 characters");

    }


    // RETURN VALIDATION ERRORS

    if (errors.length > 0) {

        return res.status(400).json({

            success: false,

            message: "Signup validation failed",

            errors: errors

        });

    }


    // MOVE TO NEXT MIDDLEWARE

    next();

}

// SIGNUP API ROUTE

router.post("/signup", validateSignup, function (req, res) {

    res.status(200).json({

        success: true,

        message: "Signup validation successful"

    });

});

// EXPORT ROUTER

module.exports = router;