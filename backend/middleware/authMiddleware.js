// IMPORT JWT

const jwt = require("jsonwebtoken");


// AUTHENTICATION MIDDLEWARE

function authenticateToken(req, res, next) {

    try {

        // GET AUTHORIZATION HEADER

        const authHeader = req.headers.authorization;


        // CHECK IF AUTHORIZATION HEADER EXISTS

        if (!authHeader) {

            return res.status(401).json({

                success: false,

                message: "Access denied. No token provided"

            });

        }


        // EXTRACT BEARER TOKEN

        const parts = authHeader.trim().split(/\s+/);


        // VALIDATE BEARER FORMAT

        if (
            parts.length !== 2 ||
            parts[0].toLowerCase() !== "bearer" ||
            !parts[1]
        ) {

            return res.status(401).json({

                success: false,

                message: "Invalid authorization header format"

            });

        }


        // EXTRACT JWT

        const token = parts[1];


        // CHECK JWT SECRET

        if (!process.env.JWT_SECRET) {

            return res.status(500).json({

                success: false,

                message: "Authentication configuration error"

            });

        }


        // VERIFY JWT

        const decoded = jwt.verify(

            token,

            process.env.JWT_SECRET

        );


        // ATTACH AUTHENTICATED USER TO REQUEST

        req.user = {

            id: decoded.id

        };


        // MOVE TO NEXT MIDDLEWARE OR ROUTE

        next();

    }

    catch (error) {

        // HANDLE EXPIRED TOKEN

        if (error.name === "TokenExpiredError") {

            return res.status(401).json({

                success: false,

                message: "Token has expired"

            });

        }


        // HANDLE INVALID TOKEN

        if (error.name === "JsonWebTokenError") {

            return res.status(401).json({

                success: false,

                message: "Invalid token"

            });

        }


        // HANDLE OTHER ERRORS

        next(error);

    }

}


// EXPORT AUTHENTICATION MIDDLEWARE

module.exports = authenticateToken;