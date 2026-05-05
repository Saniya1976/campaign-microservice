require('dotenv').config();

module.exports = {
    port: process.env.PORT || 5001,
    database: {
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        name: process.env.DB_NAME,
        port: process.env.DB_PORT || 3306
    },
    redis: {
        host: process.env.REDIS_HOST || '127.0.0.1',
        port: process.env.REDIS_PORT || 6379
    },
    mainBackendUrl: process.env.MAIN_BACKEND_URL || 'http://localhost:5000/api'
};
