const Campaign = require('../models/Campaign');
const { campaignQueue } = require('../services/queueService');
const syncService = require('../services/syncService');

exports.sendCampaign = async (req, res) => {
    try {
        const { campaignId } = req.params;
        const campaign = await Campaign.findById(campaignId);

        if (!campaign) {
            return res.status(404).json({ error: 'Campaign not found' });
        }

        // Fetch users from group
        const users = await syncService.fetchUsersByGroup(campaign.contact_group_id);
        
        if (!users || users.length === 0) {
            return res.status(400).json({ error: 'No users in target group' });
        }

        // Bulk enqueue jobs
        const jobs = users.map(user => 
            campaignQueue.add({
                campaignId: campaign.id,
                userId: user.id || user,
                payload: campaign.metadata
            }, { attempts: 3, backoff: 5000 })
        );

        await Promise.all(jobs);

        res.status(202).json({
            message: 'Dispatch initiated',
            count: users.length,
            status: 'processing'
        });
    } catch (error) {
        console.error('Controller Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

exports.getActiveCampaign = async (req, res) => {
    try {
        const userId = req.query.userId;
        const campaigns = await Campaign.findActive();

        if (!userId) {
            return res.json({ count: campaigns.length, campaigns });
        }

        // Check eligibility for each active campaign
        for (const campaign of campaigns) {
            const users = await syncService.fetchUsersByGroup(campaign.contact_group_id);
            // user could be an object {id: 123} or just an ID
            const isEligible = users.some(u => (u.id || u).toString() === userId.toString());
            
            if (isEligible) {
                return res.json({ campaign });
            }
        }

        // If we checked all campaigns and no match:
        return res.status(404).json({ error: 'No active campaigns found for this user' });
    } catch (error) {
        console.error('Eligibility Error:', error);
        res.status(500).json({ error: 'Internal server error determining campaign eligibility' });
    }
};
