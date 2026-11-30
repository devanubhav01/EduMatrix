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


// EXPORT ROUTER

module.exports = router;