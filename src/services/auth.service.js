const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const userRepository = require('../repositories/user.repository');
const env = require('../config/env');

class authService {
    async register({ name, email, password }) {

        const existingUser = await userRepository.findByEmail(email);

        if (existingUser) {
            const error = new Error('El correo electrónico ya está registrado');
            error.statusCode = 409;
            throw error;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userRepository.create({
            name,
            email,
            password: hashedPassword
        });

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt
        };
    }

    async login(email, password) {

        const user = await userRepository.findByEmail(email);

        if (!user) {
            const error = new Error('Credenciales inválidas');
            error.statusCode = 401;
            throw error;
        }

        const passwordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordValid) {
            const error = new Error('Credenciales inválidas');
            error.statusCode = 401;
            throw error;
        }

        const token = jwt.sign(
            {
                sub: user.id,
                email: user.email
            },
            env.jwt.secret,
            {
                expiresIn: env.jwt.expiresIn
            }
        );

        return {
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        };
    }
}

module.exports = new AuthService();