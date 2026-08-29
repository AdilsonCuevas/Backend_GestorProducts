const jwt = require('jsonwebtoken');
const env = require('../config/env');

const const authMiddleware = (req, res, next) => {
    try {
        const authorization = req.headers.authorization;

        if (!authorization) {
            return res.status(401).json({
                success: false,
                message: 'Token de autenticación requerido'
            });
        }

        const [type, token] = authorization.split(' ');

        if (type !== 'Bearer' || !token) {
            return res.status(401).json({
                success: false,
                message: 'Formato de token inválido'
            });
        }

        const decoded = jwt.verify(
            token,
            env.jwt.secret
        );

        req.user = {
            id: decoded.sub,
            email: decoded.email
        };

        next();

        
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Token invalido o expirado'
        });
    }
};

module.exports = authMiddleware;