const { DataSource } = require('typeorm');
const env = require('./env');

const AppDataSource = new DataSource({
    type: 'mysql',

    host: env.database.host,
    port: env.database.port,

    username: env.database.username,
    password: env.database.password,

    database: env.database.database,

    entities: [
        require('../entities/User'),
        require('../entities/Product'),
        require('../entities/Category'),
    ],

    synchronize: env.nodeEnv === 'development',

    logging: env.nodeEnv === 'development'
});

module.exports = AppDataSource;