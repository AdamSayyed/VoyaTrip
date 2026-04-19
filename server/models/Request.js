const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
    firstName: { type: String, required: true, trim: true },
    lastName:  { type: String, required: true, trim: true },
    email:     { type: String, required: true, trim: true, lowercase: true },
    phone:     { type: String, trim: true },

    q1_recharge:    { type: String },
    q2_friday:      { type: String },
    q3_dealbreaker: { type: String },
    q4_surprises:   { type: String },
    q5_dietary:     { type: [String], default: [] },
    q6_weekend:     { type: String },
    q7_budget:      { type: String },

    homeCity:         { type: String, trim: true },
    dreamDestination: { type: String, trim: true },
    lovedPlaces:      { type: String, trim: true },

    submittedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Request', requestSchema);
