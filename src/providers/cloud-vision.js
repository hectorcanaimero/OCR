const vision = require('@google-cloud/vision');
const { getGoogleCredentials } = require('../services/config.service');

// Inicializar el cliente con las credenciales configuradas
const client = new vision.ImageAnnotatorClient(getGoogleCredentials());

module.exports = client;