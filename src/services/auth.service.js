const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const userRepository = require('../repositories/user.repository');
const env = require('../config/env');

class AuthService {
    async register( dataRegister ) {
        const {email, password} = dataRegister;

        const existingUser = await userRepository.findByEmail(email);

        if (existingUser) {
            const error = new Error();
            error.errors = 'El correo electrónico ya está registrado';
            error.success = false;
            return error;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userRepository.create({
            ...dataRegister,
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
            const error = new Error();
            error.errors = 'Credenciales inválidas, correo incorrecto';
            error.success = false;
            return error;
        }

        const passwordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordValid) {
            const error = new Error();
            error.errors = 'Credenciales inválidas, contraseña incorrecta';
            error.success = false;
            return error;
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