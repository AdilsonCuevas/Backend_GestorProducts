require('dotenv').config();

const env = {
    port: Number(process.env.PORT) || 3000,

    database: {
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 3306,
        username: process.env.DB_USERNAME || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_DATABASE || 'node_auth'
    },

    jwt: {
        secret: process.env.JWT_SECRET,
        expiresIn: process.env.JWT_EXPIRES_IN || '1d'
    },

    nodeEnv: process.env.NODE_ENV || 'development'
};

if (!env.jwt.secret) {
    throw new AppError('JWT_SECRET no está configurado', 404);
}

module.exports = env;