import express from 'express';
import cors from 'cors';

const app = express();

//middlewares globales
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));


//ruta principal
app.get('/', (req, res) => {
    res.json({
        message: 'API principal funcionando'
    });
});


//manejo de rutas inexistentes
app.use((req, res) => {
    res.status(404).json({
        message: 'Ruta no encontrada'
    });
});

export default app;