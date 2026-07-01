const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    roll: {
        type: String,
        required: true
    },

    gender: String,

    dob: String,

    mobile: String,

    email: String,

    college: String,

    university: String,

    department: String,

    year: String,

    city: String,

    state: String,

    category: String,

    event: String,

    participation: String,

    teamName: String,

    members: String,

    leaderName: String,

    leaderMobile: String,

    payment: String,

    emergency: String,

    source: String,

    notes: String,

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Registration", registrationSchema);