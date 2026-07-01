const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const Registration = require("./models/Registration");
dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Home Route
app.get("/", (req, res) => {
    res.send("Backend Running...");
});

app.post("/register", async (req, res) => {

    try {

        const registration = new Registration(req.body);

        await registration.save();

        console.log("✅ Registration Saved");

        res.send("Registration Successful!");

    } catch (error) {

        console.log(error);

        res.status(500).send("Error Saving Registration");

    }

});

// ===============================
// GET ALL REGISTRATIONS
// ===============================

app.get("/registrations", async (req, res) => {

    try {

        const registrations = await Registration.find();

        res.json(registrations);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

// ===============================
// DELETE REGISTRATION
// ===============================

app.delete("/registration/:id", async (req, res) => {

    try {

        await Registration.findByIdAndDelete(req.params.id);

        res.json({
            message: "Registration Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});