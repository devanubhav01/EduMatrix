const authenticateToken = require("../middleware/authMiddleware");

const bcrypt = require("bcrypt");

// IMPORT JWT

const jwt = require("jsonwebtoken");

// IMPORT EXPRESS

const express = require("express");


// IMPORT USER MODEL

const User = require("../models/User");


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

    // PREVENT ROLE MANIPULATION

    if (
        Object.prototype.hasOwnProperty.call(req.body, "role")
    ) {

        return res.status(400).json({

            success: false,

            message: "Role cannot be assigned during signup"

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

// LOGIN REQUEST VALIDATION MIDDLEWARE

function validateLogin(req, res, next) {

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


    // GET LOGIN DETAILS

    const { email, password } = req.body;


    // CREATE VALIDATION ERRORS ARRAY

    const errors = [];


    // CHECK EMAIL

    if (
        typeof email !== "string" ||
        email.trim() === ""
    ) {

        errors.push("Email is required");

    }


    // CHECK PASSWORD

    if (
        typeof password !== "string" ||
        password.length === 0
    ) {

        errors.push("Password is required");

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


    // RETURN VALIDATION ERRORS

    if (errors.length > 0) {

        return res.status(400).json({

            success: false,

            message: "Login validation failed",

            errors: errors

        });

    }


    // MOVE TO NEXT MIDDLEWARE

    next();

}

// CHECK DUPLICATE EMAIL MIDDLEWARE

async function checkDuplicateEmail(req, res, next) {

    try {

        // NORMALIZE EMAIL

        const email = req.body.email.trim().toLowerCase();


        // CHECK EMAIL IN DATABASE

        const existingUser = await User.findOne({

            email: email

        });


        // CHECK IF USER ALREADY EXISTS

        if (existingUser) {

            return res.status(409).json({

                success: false,

                message: "Email is already registered"

            });

        }


        // MOVE TO NEXT MIDDLEWARE

        next();

    }

    catch (error) {

        next(error);

    }

}


// SIGNUP API ROUTE

router.post("/signup", validateSignup, checkDuplicateEmail, async (req, res, next) => {

    try {

        // Extract user details
        const { name, email, password } = req.body;

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create new user
        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        // Save user in MongoDB
        await newUser.save();

        // Send success response
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                user: {
                    id: newUser._id,
                    name: newUser.name,
                    email: newUser.email
                }
            }
        });

    } catch (error) {

        // Handle duplicate email race condition
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        next(error);
    }

});

// LOGIN API ROUTE

router.post("/login", validateLogin, async (req, res, next) => {

    try {

        // EXTRACT LOGIN DETAILS

        const { email, password } = req.body;


        // FIND USER IN DATABASE

        const user = await User.findOne({

            email: email.trim().toLowerCase()

        });


        // CHECK IF USER EXISTS

        if (!user) {

            return res.status(401).json({

                success: false,

                message: "Invalid email or password"

            });

        }


        // VERIFY PASSWORD

        const isMatch = await bcrypt.compare(

            password,

            user.password

        );


        // CHECK PASSWORD RESULT

        if (!isMatch) {

            return res.status(401).json({

                success: false,

                message: "Invalid email or password"

            });

        }

        // GENERATE JWT TOKEN

        const token = jwt.sign(

            {
                id: user._id
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "1d"
            }

        );

        // SEND LOGIN SUCCESS RESPONSE

        // SEND LOGIN SUCCESS RESPONSE

        res.status(200).json({

            success: true,

            message: "Login successful",

            data: {

                user: {

                    id: user._id,

                    name: user.name,

                    email: user.email

                },

                token: token

            }

        });

    }

    catch (error) {

        next(error);

    }

});

// TEMPORARY AUTHENTICATION TEST ROUTE



// EXPORT ROUTER

module.exports = router;