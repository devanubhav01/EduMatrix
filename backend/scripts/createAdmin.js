// LOAD ENVIRONMENT VARIABLES

require("dotenv").config({
    path: require("path").join(__dirname, "../.env")
});


// IMPORT DATABASE CONNECTION

const connectDB = require("../config/db");


// IMPORT USER MODEL

const User = require("../models/User");


// IMPORT BCRYPT

const bcrypt = require("bcrypt");


// CREATE ADMIN FUNCTION

async function createAdmin() {

    try {

        // CHECK ADMIN CREDENTIALS

        const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;


        if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {

            throw new Error("Admin environment variables are missing");

        }


        // VALIDATE PASSWORD LENGTH

        if (ADMIN_PASSWORD.length < 12) {

            throw new Error("Admin password must contain at least 12 characters");

        }


        // CONNECT DATABASE

        await connectDB();


        // NORMALIZE EMAIL

        const email = ADMIN_EMAIL.trim().toLowerCase();


        // CHECK EXISTING USER

        const existingUser = await User.findOne({

            email: email

        });


        if (existingUser) {

            throw new Error("An account with this email already exists");

        }


        // HASH PASSWORD

        const hashedPassword = await bcrypt.hash(

            ADMIN_PASSWORD,

            12

        );


        // CREATE ADMIN USER

        const admin = new User({

            name: ADMIN_NAME,

            email: email,

            password: hashedPassword,

            role: "admin"

        });


        // SAVE ADMIN

        await admin.save();


        console.log("Admin account created successfully!");

        console.log("Admin Email:", admin.email);

        console.log("Admin Role:", admin.role);

    }

    catch (error) {

        console.error("Admin Creation Failed:", error.message);

        process.exitCode = 1;

    }

    finally {

        // CLOSE DATABASE CONNECTION

        await require("mongoose").disconnect();

    }

}


// EXECUTE FUNCTION

createAdmin();