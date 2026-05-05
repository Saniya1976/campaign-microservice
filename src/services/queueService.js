const Queue = require('bull');
const config = require('../config');

const campaignQueue = new Queue('campaign-dispatch', {
    redis: config.redis
});

module.exports = { campaignQueue };
