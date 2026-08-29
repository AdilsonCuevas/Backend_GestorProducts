const authService = require('../services/auth.service');

class authController {
    async register(req, res, next) {
        try {
            const { name, email, password } = req.body;

            const user = await authService.register({ name, email, password});

            return res.status(201).json({
                success: true,
                message: 'Usuario registrado correctamente',
                data: user
            });
        } catch (error) {
            next(error);
        }
    }

    async login(req, res, next) {
        try {
            const { email, password } = req.body;

            const result = await authService.login(
                email,
                password
            );

            return res.status(200).json({
                success: true,
                message: 'Login correcto',
                data: result
            });
        } catch (error) {
            next(error);
        }
    }
}