const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
//const productsRoutes = require('./routes/products.routes');
const productRoutes = require('./routes/product.routes');
const categoryRoutes = require('./routes/category.routes');

const errorMiddleware = require('./middlewares/error.middleware');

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

//rutas definidas
app.use('/api/auth', authRoutes);
app.use('/api/auth/producto', productRoutes);
app.use('/api/auth/categorias', categoryRoutes);
//app.use('/api/public', productsRoutes);

//control de errores
app.use(errorMiddleware);


//manejo de rutas inexistentes
app.use((req, res) => {
    res.status(404).json({
        message: 'Ruta no encontrada'
    });
});

module.exports = app;