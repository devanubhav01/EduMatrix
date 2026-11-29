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


    // MOVE TO NEXT MIDDLEWARE

    next();

}


// EXPORT MIDDLEWARE

module.exports = validateBook;