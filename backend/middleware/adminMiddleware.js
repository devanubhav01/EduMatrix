// IMPORT USER MODEL

const User = require("../models/User");


// ADMIN AUTHORIZATION MIDDLEWARE

async function authorizeAdmin(req, res, next) {

    try {

        // CHECK AUTHENTICATED USER

        if (!req.user || !req.user.id) {

            return res.status(401).json({

                success: false,

                message: "Authentication required"

            });

        }


        // FIND CURRENT USER IN DATABASE

        const user = await User.findById(req.user.id).select("role");


        // CHECK IF USER EXISTS

        if (!user) {

            return res.status(401).json({

                success: false,

                message: "User account no longer exists"

            });

        }


        // CHECK ADMIN ROLE

        if (user.role !== "admin") {

            return res.status(403).json({

                success: false,

                message: "Access denied. Admin privileges required"

            });

        }


        // ALLOW ADMIN ACCESS

        next();

    }

    catch (error) {

        // HANDLE INVALID USER ID

        if (error.name === "CastError") {

            return res.status(401).json({

                success: false,

                message: "Invalid user identity"

            });

        }


        // FORWARD OTHER ERRORS

        next(error);

    }

}


// EXPORT MIDDLEWARE

module.exports = authorizeAdmin;