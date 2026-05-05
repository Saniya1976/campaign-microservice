const express = require('express');
const router = express.Router();
const campaignController = require('../controllers/campaignController');

router.get('/active', campaignController.getActiveCampaign);
router.post('/:campaignId/send', campaignController.sendCampaign);

module.exports = router;
