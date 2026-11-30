// EduMatrix Backend

console.log("Welcome to EduMatrix Backend!");

// IMPORT DOTENV

require("dotenv").config({
    path: require("path").join(__dirname, ".env")
});

console.log("MongoDB URI Loaded:", !!process.env.MONGODB_URI);

const connectDB = require("./config/db");

// IMPORT EXPRESS

const express = require("express");
const morgan = require("morgan");  // IMPORT MORGAN

// IMPORT CORS

const cors = require("cors");

// IMPORT HELMET
const helmet = require("helmet");

// IMPORT COMPRESSION

const compression = require("compression");

// CREATE EXPRESS APPLICATION

const app = express();

// IMPORT BUILT-IN MODULES

const fs = require("fs");

const path = require("path");


// IMPORT CUSTOM MODULE



const books = require("./utils/bookData");

const bookRoutes = require("./routes/bookRoutes");

const authRoutes = require("./routes/authRoutes");

const userRoutes = require("./routes/userRoutes");

// IMPORT CUSTOM ERROR CLASS

const AppError = require("./utils/AppError");


// CREATE DATA FOLDER PATH

const dataFolder = path.join(__dirname, "data");

const booksFile = path.join(dataFolder, "books.json");


// CREATE DATA FOLDER

if (!fs.existsSync(dataFolder)) {

    fs.mkdirSync(dataFolder);

}


// CREATE JSON FILE

if (!fs.existsSync(booksFile)) {

    fs.writeFileSync(
        booksFile,
        JSON.stringify(books, null, 2)
    );

}


// READ JSON FILE

fs.readFile(booksFile, "utf8", function (error, data) {

    if (error) {

        console.log("Error reading books:", error);

        return;

    }

    const storedBooks = JSON.parse(data);

    console.log("EduMatrix Books:");

    console.log(storedBooks);

    console.log("Total Books:", storedBooks.length);

});

// SERVER CONFIGURATION

const PORT = 3000;

// JSON MIDDLEWARE

app.use(express.json());

// BUILT-IN MIDDLEWARE - URL ENCODED DATA

app.use(express.urlencoded({ extended: true }));

// THIRD-PARTY MIDDLEWARE - CORS

app.use(cors({
    origin: "http://localhost:5173"
}));

// CUSTOM MIDDLEWARE

// THIRD-PARTY MIDDLEWARE - MORGAN

app.use(morgan("dev"));

// HELMET MIDDLEWARE
app.use(helmet());

// COMPRESSION MIDDLEWARE

app.use(compression());

// BUILT-IN MIDDLEWARE - SERVE STATIC FILES

app.use(express.static(require("path").join(__dirname, "public")));

// CONNECT BOOK ROUTES

 app.use("/api/books", bookRoutes);
 
// CONNECT AUTH ROUTES

app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

// HOME ROUTE

app.get("/", function (req, res) {

    res.send("Welcome to EduMatrix Backend Server!");

});

// TEMPORARY ROUTE TO TEST CUSTOM ERROR



// TEMPORARY ROUTE TO TEST UNEXPECTED ERROR


// HANDLE INVALID API ROUTES

app.use(function (req, res) {

    res.status(404).json({
        success: false,
        message: "API route not found"
    });

});

// CENTRALIZED ERROR HANDLING MIDDLEWARE

app.use(function (err, req, res, next) {

    // HANDLE MONGOOSE VALIDATION ERROR

    if (err.name === "ValidationError") {

        const errors = Object.values(err.errors).map(function (error) {

            return {
                field: error.path,
                message: error.message
            };

        });

        return res.status(400).json({

            success: false,
            message: "Validation failed",
            errors: errors

        });

    }


    // HANDLE MONGOOSE CAST ERROR

    if (err.name === "CastError") {

        return res.status(400).json({

            success: false,
            message: "Invalid data format",
            field: err.path

        });

    }

    // HANDLE CUSTOM OPERATIONAL ERRORS

    if (err.isOperational) {

        return res.status(err.statusCode).json({

            success: false,

            status: err.status,

            message: err.message

        });

    }

    // HANDLE UNEXPECTED ERRORS

    console.error("Centralized Error Handler:", err);

    return res.status(500).json({

        success: false,
        message: err.operation || "Internal server error"

    });

});

// START SERVER AFTER DATABASE CONNECTION

async function startServer() {

    try {

        await connectDB();

        app.listen(PORT, function () {

            console.log(`EduMatrix Server running on port ${PORT}`);

        });

    }

    catch (error) {

        console.log("Server could not start!");

        process.exit(1);

    }

}


startServer();


