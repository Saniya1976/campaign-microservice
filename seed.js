const Campaign = require('./src/models/Campaign');
const db = require('./src/config/db');

async function seed() {
    console.log('⏳ Seeding Production Data...');
    
    // Clear old data (mock truncate)
    await db.query('TRUNCATE TABLE campaigns');

    const demoCampaigns = [
        { externalId: 'C-001', name: 'Diwali Blast', status: 'active', groupId: 1, metadata: { discount: '50%' } },
        { externalId: 'C-002', name: 'Winter Sale', status: 'active', groupId: 2, metadata: { discount: '20%' } },
        { externalId: 'C-003', name: 'Summer Deal', status: 'paused', groupId: 1, metadata: { discount: '10%' } }
    ];

    for (const c of demoCampaigns) {
        const id = await Campaign.create(c);
        console.log(`✅ Created: ${c.name} (ID: ${id})`);
    }

    console.log('\n🚀 Production Seeding Complete.');
    process.exit(0);
}

seed().catch(err => {
    console.error(err);
    process.exit(1);
});
