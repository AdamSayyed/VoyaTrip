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

    q_flight:            { type: String },
    q_flightMaxHours:    { type: String, trim: true },
    q_tripLength:        { type: String },
    q_dates:             { type: String },
    q_dateWindow:        { type: String, trim: true },
    q_location:          { type: String },
    q_homeZip:           { type: String, trim: true },
    q_passport:          { type: String },
    q_countryRestrictions: { type: String, trim: true },
    q_vaccinations:      { type: String },

    q_groupType:         { type: String },
    q_children:          { type: String, trim: true },

    q_secrecy:           { type: String },
    q_secrecyNotes:      { type: String, trim: true },
    q_camera:            { type: String },

    q_points:            { type: String },
    q_pointsDetails:     { type: String, trim: true },
    q_preferredAirline:  { type: String, trim: true },
    q_airlineAmenities:  { type: [String], default: [] },

    q_weather:           { type: String },

    submittedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Request', requestSchema);
