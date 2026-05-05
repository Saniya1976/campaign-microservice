const db = require('../config/db');

class Campaign {
    static async findById(id) {
        const [rows] = await db.query('SELECT * FROM campaigns WHERE id = ?', [id]);
        return rows[0];
    }

    static async findActive() {
        const [rows] = await db.query('SELECT * FROM campaigns WHERE status = "active"');
        return rows;
    }

    static async create(data) {
        const sql = `INSERT INTO campaigns (external_campaign_id, name, status, metadata, contact_group_id) VALUES (?, ?, ?, ?, ?)`;
        const params = [data.externalId, data.name, data.status, JSON.stringify(data.metadata), data.groupId];
        const [result] = await db.query(sql, params);
        return result.insertId;
    }
}

module.exports = Campaign;
