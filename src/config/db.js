const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
const config = require('./index');

const DB_FILE = path.join(__dirname, '../../database.json');
let pool = null;

const localDb = {
    async query(sql, params) {
        const data = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
        const normalizedSql = sql.toLowerCase();
        
        if (normalizedSql.startsWith('truncate')) {
            data.campaigns = [];
            fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
            return [{}];
        }

        if (normalizedSql.startsWith('insert into campaigns')) {
            const newId = data.campaigns.length > 0 ? Math.max(...data.campaigns.map(c => c.id)) + 1 : 1;
            const newCampaign = {
                id: newId,
                external_campaign_id: params[0],
                name: params[1],
                status: params[2],
                metadata: params[3],
                contact_group_id: params[4],
                created_at: new Date().toISOString()
            };
            data.campaigns.push(newCampaign);
            fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
            return [{ insertId: newId }];
        }

        if (normalizedSql.includes('where id = ?')) return [data.campaigns.filter(c => c.id == params[0])];
        if (normalizedSql.includes('active')) return [data.campaigns.filter(c => c.status === 'active')];
        return [data.campaigns];
    }
};

const db = {
    async query(sql, params) {
        if (!pool) {
            pool = mysql.createPool({
                ...config.database,
                connectTimeout: 2000
            });
        }
        try {
            const [results] = await pool.query(sql, params);
            return [results];
        } catch (err) {
            console.warn(`[DB-FALLBACK] MySQL Error: ${err.message}. Using local storage.`);
            return await localDb.query(sql, params);
        }
    }
};

module.exports = db;
