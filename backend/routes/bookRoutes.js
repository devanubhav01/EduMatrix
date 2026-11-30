

// IMPORT EXPRESS

const express = require("express");

// IMPORT MONGOOSE
const mongoose = require("mongoose");

// IMPORT BOOK VALIDATION MIDDLEWARE

const validateBook = require("../middleware/bookValidation");

// IMPORT AUTHENTICATION MIDDLEWARE

const authenticateToken = require("../middleware/authMiddleware");


// IMPORT ADMIN AUTHORIZATION MIDDLEWARE

const authorizeAdmin = require("../middleware/adminMiddleware");

// CREATE ROUTER

const router = express.Router();

// MIDDLEWARE 1 - REQUEST LOGGER

function requestLogger(req, res, next) {

    console.log("Middleware 1: Request Logger");

    console.log(
        `${req.method} ${req.originalUrl}`
    );

    next();

}

// MIDDLEWARE 2 - REQUEST TIME TRACKER

function requestTimeTracker(req, res, next) {

    console.log("Middleware 2: Request Time Tracker");


    req.requestTime = new Date();

    next();

}

// REGISTER ROUTER-LEVEL MIDDLEWARE

router.use(requestLogger);

router.use(requestTimeTracker);

// IMPORT BOOK MODEL

const Book = require("../models/Book");

// FORWARD API ERRORS TO CENTRALIZED ERROR HANDLER

function forwardError(error, next, operation) {

    // LOG ERROR FOR DEVELOPER

    console.error(error);

    // ATTACH OPERATION INFORMATION

    error.operation = operation;

    // FORWARD ERROR TO EXPRESS ERROR MIDDLEWARE

    next(error);

}

// GET ALL BOOKS FROM DATABASE

router.get("/", async function (req, res, next) {

    try {

        // VERIFY REQUEST TIME FROM MIDDLEWARE


        // FETCH ALL BOOKS

        const books = await Book.find();


        // SEND RESPONSE

        res.status(200).json({

            success: true,

            message: "Books fetched successfully",

            data: {

                totalBooks: books.length,

                books: books

            }

        });

    }

    catch (error) {

        forwardError(
            error,
            next,
            "Error fetching books"
        );

    }

});

// GET SINGLE BOOK BY ID

router.get("/:id", async function (req, res, next) {

    try {

        // GET BOOK ID FROM URL
        const bookId = req.params.id;

        // VALIDATE BOOK ID
        if (!mongoose.Types.ObjectId.isValid(bookId)) {

            return res.status(400).json({
                success: false,
                message: "Invalid Book ID"
            });

        }

        // FIND BOOK BY ID
        const book = await Book.findById(bookId);

        // CHECK IF BOOK EXISTS
        if (!book) {

            return res.status(404).json({
                success: false,
                message: "Book not found"
            });

        }

        // SEND BOOK DETAILS
        // SEND STANDARD SUCCESS RESPONSE

        res.status(200).json({

            success: true,

            message: "Book fetched successfully",

            data: {

                book: book

            }

        });

    }
    catch (error) {

        forwardError(
            error,
            next,
            "Error fetching book"
        );

    }

});


// ADD NEW BOOK TO DATABASE

router.post(
    "/",
    authenticateToken,
    authorizeAdmin,
    validateBook,
    async (req, res, next) => {

    try {

        // GET BOOK DETAILS

        const {
            title,
            author,
            price,
            category,
            duration
        } = req.body;


        // CREATE NEW BOOK

        const newBook = new Book({

            title,
            author,
            price,
            category,
            duration

        });


        // SAVE BOOK IN DATABASE

        const savedBook = await newBook.save();


        // SEND SUCCESS RESPONSE

        res.status(201).json({

            success: true,

            message: "Book added successfully",

            data: {

                book: savedBook

            }

        });

    }

    catch (error) {

        forwardError(error, next, "Error adding book");

    }

});


// UPDATE EXISTING BOOK

router.put(
    "/:id",
    authenticateToken,
    authorizeAdmin,
    validateBook,
    async function (req, res, next) {

    try {

        // GET BOOK ID FROM URL

        const bookId = req.params.id;


        // VALIDATE BOOK ID

        if (!mongoose.Types.ObjectId.isValid(bookId)) {

            return res.status(400).json({

                success: false,

                message: "Invalid Book ID"

            });

        }


        // GET UPDATED BOOK DETAILS

        const { title, author, price, category, duration } = req.body;


        // UPDATE BOOK IN DATABASE

        const updatedBook = await Book.findByIdAndUpdate(

            bookId,

            {

                title,

                author,

                price,

                category,

                duration

            },

            {

                new: true,

                runValidators: true

            }

        );


        // CHECK IF BOOK EXISTS

        if (!updatedBook) {

            return res.status(404).json({

                success: false,

                message: "Book not found"

            });

        }


        // SEND UPDATED BOOK DETAILS

        res.status(200).json({

            success: true,

            message: "Book updated successfully",

            data: {
                book: updatedBook
            }

        });

    }

    catch (error) {

        forwardError(
            error,
            next,
            "Error updating book"
        );

    }

});

// DELETE BOOK FROM DATABASE

router.delete(
    "/:id",
    authenticateToken,
    authorizeAdmin,
    async function (req, res, next) {

    try {

        // GET BOOK ID FROM URL

        const bookId = req.params.id;


        // VALIDATE BOOK ID

        if (!mongoose.Types.ObjectId.isValid(bookId)) {

            return res.status(400).json({

                success: false,

                message: "Invalid Book ID"

            });

        }


        // DELETE BOOK FROM DATABASE

        const deletedBook = await Book.findByIdAndDelete(bookId);


        // CHECK IF BOOK EXISTS

        if (!deletedBook) {

            return res.status(404).json({

                success: false,

                message: "Book not found"

            });

        }


        // SEND RESPONSE

        // SEND STANDARD SUCCESS RESPONSE

        res.status(200).json({

            success: true,

            message: "Book deleted successfully",

            data: {

                book: deletedBook

            }

        });

    }

    catch (error) {

        forwardError(
            error,
            next,
            "Error deleting book"
        );

    }

});

// EXPORT ROUTER

module.exports = router;

