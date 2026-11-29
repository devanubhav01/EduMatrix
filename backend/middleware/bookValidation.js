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

    const invalidFields = [];


    if (typeof title !== "string") {

        invalidFields.push("title");

    }

    if (typeof author !== "string") {

        invalidFields.push("author");

    }

    if (typeof price !== "number" || !Number.isFinite(price)) {

        invalidFields.push("price");

    }

    if (typeof category !== "string") {

        invalidFields.push("category");

    }

    if (typeof duration !== "number" || !Number.isFinite(duration)) {

        invalidFields.push("duration");

    }


    // RETURN ERROR IF DATA TYPES ARE INVALID

    if (invalidFields.length > 0) {

        return res.status(400).json({

            success: false,

            message: "Invalid data types",

            invalidFields: invalidFields

        });

    }


    // CHECK PRICE VALUE

    if (price < 0) {

        return res.status(400).json({

            success: false,

            message: "Price cannot be negative"

        });

    }


    // CHECK DURATION VALUE

    if (duration < 1) {

        return res.status(400).json({

            success: false,

            message: "Duration must be at least 1 day"

        });

    }

    // MOVE TO NEXT MIDDLEWARE

    next();

}


// EXPORT MIDDLEWARE

module.exports = validateBook;