const { campaignQueue } = require('../services/queueService');


campaignQueue.process(async (job) => {
    const { campaignId, userId, payload } = job.data;

    console.log(`[QUEUE] Processing job ${job.id} for Campaign ${campaignId} -> User ${userId}`);
    
    // Add real integration here (Twilio, SendGrid, etc.)
    await new Promise(resolve => setTimeout(resolve, 500));

    console.log(`[QUEUE] Successfully sent message to User ${userId} for Campaign ${campaignId}`);
    console.log(`[QUEUE] Job ${job.id} completed successfully.`);
    return { success: true };
});

campaignQueue.on('failed', (job, err) => {
    console.error(`[WORKER] Job ${job.id} failed: ${err.message}`);
});
