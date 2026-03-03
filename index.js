const { onRequest } = require("firebase-functions/v2/https");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const mongoSanitize = require("express-mongo-sanitize");

// IMPORTANT: We cannot use the Docker sandbox on Firebase Functions 
// (Serverless doesn't support spawning Docker containers dynamically).
// The /api/sandbox/run endpoint will be mocked or disabled here.

const aptitudeRoutes = require("./routes/aptitude.routes");
const verbalRoutes = require("./routes/verbal.routes");
const analyticsRoutes = require("./routes/analytics.routes");

const app = express();

// Security Middlewares
app.use(helmet());
app.use(cors({ origin: true }));
app.use(express.json());
app.use(mongoSanitize());

// Connect to MongoDB using environment config
// We'll set this using: firebase functions:config:set mongo.uri="mongodb+srv..."
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/eduverse";

mongoose.connect(MONGODB_URI)
    .then(() => console.log('Connected to MongoDB Atlas'))
    .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/aptitude', aptitudeRoutes);
app.use('/api/verbal', verbalRoutes);
app.use('/api/analytics', analyticsRoutes);

app.use('/api/sandbox', (req, res) => {
    res.status(501).json({
        error: "Sandbox Code Execution is disabled on Firebase Functions.",
        message: "Docker containers cannot be spun up in a serverless function environment. Please deploy a Native Node VPS (Render/DigitalOcean) for this feature."
    });
});

// Export the Express API as a Firebase Cloud Function
exports.api = onRequest({ cors: true, maxInstances: 10 }, app);
