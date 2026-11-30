// CUSTOM BOOK VALIDATION MIDDLEWARE

function validateBook(req, res, next) {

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


    // REQUIRED BOOK FIELDS

    const requiredFields = [

        "title",
        "author",
        "price",
        "category",
        "duration"

    ];


    // CHECK UNAUTHORIZED FIELDS

    const invalidFields = Object.keys(req.body).filter(

        field => !requiredFields.includes(field)

    );


    if (invalidFields.length > 0) {

        return res.status(400).json({

            success: false,
            message: "Invalid fields provided",
            invalidFields: invalidFields

        });

    }


    // FIND MISSING FIELDS

    const missingFields = requiredFields.filter(function (field) {

        return (

            req.body[field] === undefined ||

            req.body[field] === null ||

            (

                typeof req.body[field] === "string" &&

                req.body[field].trim() === ""

            )

        );

    });


    // CHECK MISSING FIELDS

    if (missingFields.length > 0) {

        return res.status(400).json({

            success: false,
            message: "Required fields are missing",
            missingFields: missingFields

        });

    }


    // GET BOOK DETAILS

    const { title, author, price, category, duration } = req.body;


    // CHECK DATA TYPES

    const invalidDataTypes = [];


    if (typeof title !== "string") {

        invalidDataTypes.push("title");

    }

    if (typeof author !== "string") {

        invalidDataTypes.push("author");

    }

    if (typeof price !== "number" || !Number.isFinite(price)) {

        invalidDataTypes.push("price");

    }

    if (typeof category !== "string") {

        invalidDataTypes.push("category");

    }

    if (typeof duration !== "number" || !Number.isFinite(duration)) {

        invalidDataTypes.push("duration");

    }


    // CHECK INVALID DATA TYPES

    if (invalidDataTypes.length > 0) {

        return res.status(400).json({

            success: false,
            message: "Invalid data types",
            invalidFields: invalidDataTypes

        });

    }


    // CHECK STRING VALUES

    if (
        title.trim().length === 0 ||
        author.trim().length === 0 ||
        category.trim().length === 0
    ) {

        return res.status(400).json({

            success: false,
            message: "Title, author and category cannot be empty"

        });

    }


    // CHECK PRICE

    if (price < 0) {

        return res.status(400).json({

            success: false,
            message: "Price cannot be negative"

        });

    }


    // CHECK DURATION

    if (!Number.isInteger(duration) || duration < 1) {

        return res.status(400).json({

            success: false,
            message: "Duration must be a positive integer"

        });

    }


    // MOVE TO NEXT MIDDLEWARE

    next();

}


// EXPORT MIDDLEWARE

module.exports = validateBook;