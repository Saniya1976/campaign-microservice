const express = require('express');
const config = require('./src/config');
const campaignRoutes = require('./src/routes/campaignRoutes');

const app = express();
app.use(express.json());
app.use(express.static('public'));

// Routes
app.use('/api/campaign', campaignRoutes);

// Health Check
app.get('/health', (req, res) => res.json({ status: 'UP', service: 'Campaign-Service' }));

// Start Server
app.listen(config.port, () => {
    console.log(`🚀 Campaign Microservice running on port ${config.port}`);
    console.log(`[ 🌐 UI DEMO] Interactive demo available at http://localhost:${config.port}`);
    console.log(`[INFO] Service isolates DB state and handles dynamic eligibility check via main backend`);
});

// Start Worker (In production, this would be a separate process)
require('./src/workers/campaignWorker');
