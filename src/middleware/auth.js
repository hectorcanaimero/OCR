const basicAuth = require('express-basic-auth');
const { state } = require('../services/config.service');

// Middleware de autenticación básica
const authMiddleware = basicAuth({
    users: {
        [state.authUsername || 'admin']: state.authPassword || 'password'
    },
    challenge: true, // Envía WWW-Authenticate header
    unauthorizedResponse: (req) => {
        return {
            error: 'Unauthorized',
            message: 'Acceso denegado. Credenciales inválidas.'
        };
    }
});

module.exports = authMiddleware;
