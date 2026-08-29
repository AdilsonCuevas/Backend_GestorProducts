import dotenv from 'dotenv';
import app from './app.js'

dotenv.config();

const PORT = process.env.PORT || 300;

const startServer = async () => {
    try {
        app.listen(PORT, () => {
            console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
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