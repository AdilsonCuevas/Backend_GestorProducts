const authService = require('../services/auth.service');

class authController {
    async register(req, res, next) {
        try {

            const user = await authService.register(req.body);

            if (user.success !== undefined) {
                return res.status(401).json({
                    success: user.success,
                    message: user.errors
                });
            } else {
                return res.status(201).json({
                    success: true,
                    message: 'Usuario registrado correctamente',
                    data: user
                });
            }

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

            if (result.success !== undefined) {
                return res.status(401).json({
                    success: result.success,
                    message: result.errors
                });
            } else {
                return res.status(200).json({
                    success: true,
                    message: 'Login correcto',
                    data: result
                });
            }

            
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new authController();