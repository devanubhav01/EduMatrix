// CUSTOM ERROR CLASS

class AppError extends Error {

    constructor(message, statusCode) {

        // CALL PARENT ERROR CLASS CONSTRUCTOR

        super(message);

        // SET ERROR STATUS CODE

        this.statusCode = statusCode;

        // SET ERROR STATUS

        this.status = `${statusCode}`.startsWith("4")
            ? "fail"
            : "error";

        // IDENTIFY OPERATIONAL ERROR

        this.isOperational = true;

        // CAPTURE ERROR STACK

        Error.captureStackTrace(this, this.constructor);

    }

}

// EXPORT CUSTOM ERROR CLASS

module.exports = AppError;