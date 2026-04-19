require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const requestsRouter = require('./routes/requests');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, '..')));

app.use('/api/requests', requestsRouter);

app.get('/health', (req, res) => {
    res.json({ status: 'ok', db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Successfully connected to MongoDB');
        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Server is live on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error('CRITICAL ERROR: Could not connect to MongoDB Atlas.');
        console.error('Error Details:', err.message);
        console.error('Check if your MongoDB Atlas Network Access allows 0.0.0.0/0');
        // We let it crash so Render logs it as a failure
        process.exit(1);
    });
