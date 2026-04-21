const express = require('express');
const router = express.Router();
const Request = require('../models/Request');

router.post('/', async (req, res) => {
    try {
        const body = req.body;

        if (!body.firstName || !body.lastName || !body.email) {
            return res.status(400).json({ error: 'firstName, lastName, and email are required.' });
        }

        const doc = new Request({
            firstName:        body.firstName,
            lastName:         body.lastName,
            email:            body.email,
            phone:            body.phone || '',
            q1_recharge:      body.q1 || '',
            q2_friday:        body.q2 || '',
            q3_dealbreaker:   body.q3 || '',
            q4_surprises:     body.q4 || '',
            q5_dietary:       body.q5 || [],
            q6_weekend:       body.q6 || '',
            q7_budget:        body.q7 || '',
            homeCity:         body.home || '',
            dreamDestination: body.dream || '',
            lovedPlaces:      body.loved || '',

            q_flight:            body.q_flight || '',
            q_flightMaxHours:    body.q_flightMaxHours || '',
            q_tripLength:        body.q_tripLength || '',
            q_dates:             body.q_dates || '',
            q_dateWindow:        body.q_dateWindow || '',
            q_location:          body.q_location || '',
            q_homeZip:           body.q_homeZip || '',
            q_passport:          body.q_passport || '',
            q_countryRestrictions: body.q_countryRestrictions || '',
            q_vaccinations:      body.q_vaccinations || '',

            q_groupType:         body.q_groupType || '',
            q_children:          body.q_children || '',

            q_secrecy:           body.q_secrecy || '',
            q_secrecyNotes:      body.q_secrecyNotes || '',
            q_camera:            body.q_camera || '',

            q_points:            body.q_points || '',
            q_pointsDetails:     body.q_pointsDetails || '',
            q_preferredAirline:  body.q_preferredAirline || '',
            q_airlineAmenities:  body.q_airlineAmenities || [],

            q_weather:           body.q_weather || ''
        });

        const saved = await doc.save();
        res.status(201).json({ success: true, id: saved._id });
    } catch (err) {
        console.error('Error saving request:', err.message);
        res.status(500).json({ error: 'Failed to save submission.' });
    }
});

router.get('/', async (req, res) => {
    try {
        const requests = await Request.find().sort({ submittedAt: -1 });
        res.json(requests);
    } catch (err) {
        console.error('Error fetching requests:', err.message);
        res.status(500).json({ error: 'Failed to fetch submissions.' });
    }
});

module.exports = router;
