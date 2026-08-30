require("dotenv").config();
const app = require('./app');
const AppDataSource = require('./config/database');
const env = require('./config/env');

const startServer = async () => {
    try {
         await AppDataSource.initialize();

        console.log('✅ Conexión con MySQL establecida');

        app.listen(env.port, () => {
            console.log(`🚀 Servidor ejecutándose en http://localhost:${env.port}`);
        })
    } catch (error) {
        console.error(
            'No se pudo iniciar servidor',
            error
        );

        process.exit(1);
    }
    
};

startServer();