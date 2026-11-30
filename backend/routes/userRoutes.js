// IMPORT EXPRESS

const express = require("express");


// IMPORT USER MODEL

const User = require("../models/User");


// IMPORT AUTHENTICATION MIDDLEWARE

const authenticateToken = require("../middleware/authMiddleware");


// CREATE ROUTER

const router = express.Router();


// GET LOGGED-IN USER PROFILE API

router.get("/profile", authenticateToken, async (req, res, next) => {

    try {

        // FIND AUTHENTICATED USER IN DATABASE

        const user = await User.findById(req.user.id).select("-password");


        // CHECK IF USER EXISTS

        if (!user) {

            return res.status(404).json({

                success: false,

                message: "User not found"

            });

        }


        // SEND USER PROFILE RESPONSE

        res.status(200).json({

            success: true,

            message: "User profile fetched successfully",

            data: {

                user: {

                    id: user._id,

                    name: user.name,

                    email: user.email,

                    createdAt: user.createdAt,

                    updatedAt: user.updatedAt

                }

            }

        });

    }

    catch (error) {

        next(error);

    }

});


// UPDATE LOGGED-IN USER PROFILE API

router.put("/profile", authenticateToken, async (req, res, next) => {

    try {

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


        // ALLOW ONLY NAME FIELD

        const allowedFields = ["name"];

        const requestedFields = Object.keys(req.body);


        // CHECK UNAUTHORIZED FIELDS

        const invalidFields = requestedFields.filter(

            field => !allowedFields.includes(field)

        );


        if (invalidFields.length > 0) {

            return res.status(400).json({

                success: false,

                message: "Only name field can be updated"

            });

        }


        // CHECK NAME FIELD

        const { name } = req.body;


        if (typeof name !== "string" || name.trim().length < 2) {

            return res.status(400).json({

                success: false,

                message: "Name must be at least 2 characters long"

            });

        }


        // FIND AUTHENTICATED USER

        const user = await User.findById(req.user.id);


        // CHECK IF USER EXISTS

        if (!user) {

            return res.status(404).json({

                success: false,

                message: "User not found"

            });

        }


        // UPDATE USER NAME

        user.name = name.trim();


        // SAVE UPDATED USER

        await user.save();


        // SEND UPDATED PROFILE RESPONSE

        res.status(200).json({

            success: true,

            message: "Profile updated successfully",

            data: {

                user: {

                    id: user._id,

                    name: user.name,

                    email: user.email,

                    createdAt: user.createdAt,

                    updatedAt: user.updatedAt

                }

            }

        });

    }

    catch (error) {

        next(error);

    }

});

// DELETE LOGGED-IN USER ACCOUNT API

router.delete("/profile", authenticateToken, async (req, res, next) => {

    try {

        // FIND AND DELETE AUTHENTICATED USER

        const deletedUser = await User.findByIdAndDelete(req.user.id);


        // CHECK IF USER EXISTS

        if (!deletedUser) {

            return res.status(404).json({

                success: false,

                message: "User not found"

            });

        }


        // SEND SUCCESS RESPONSE

        res.status(200).json({

            success: true,

            message: "Account deleted successfully",

            data: {

                user: {

                    id: deletedUser._id,

                    name: deletedUser.name,

                    email: deletedUser.email

                }

            }

        });

    }

    catch (error) {

        next(error);

    }

});

// EXPORT ROUTER

module.exports = router;