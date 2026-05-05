const axios = require('axios');
const config = require('../config');

exports.fetchUsersByGroup = async (groupId) => {
    try {
        const response = await axios.get(`${config.mainBackendUrl}/contact-group/${groupId}/users`);
        return response.data.users || response.data || [];
    } catch (error) {
        // Fallback for Demo/Interview
        console.warn(`[SYNC-FALLBACK] Main backend unreachable. Using mock user group.`);
        return [
            { id: 123, name: 'Sample User 1' },
            { id: 456, name: 'Sample User 2' },
            { id: 789, name: 'Sample User 3' }
        ];
    }
};
