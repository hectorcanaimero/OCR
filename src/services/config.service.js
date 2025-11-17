const state = {
    port: process.env.PORT,
    openai: process.env.OPENAI_API_KEY,
    authUsername: process.env.AUTH_USERNAME,
    authPassword: process.env.AUTH_PASSWORD,
    // Google Cloud Vision - Múltiples opciones de configuración
    googleKeyFilename: process.env.GOOGLE_APPLICATION_CREDENTIALS, // Opción 1: Path al archivo
    googleCredentialsJson: process.env.GOOGLE_CREDENTIALS_JSON, // Opción 2: JSON como string
}

/**
 * Obtiene las credenciales de Google Cloud de múltiples formas:
 * 1. Variable de entorno GOOGLE_CREDENTIALS_JSON (JSON como string) - Ideal para Docker/Cloud
 * 2. Variable de entorno GOOGLE_APPLICATION_CREDENTIALS (path al archivo)
 * 3. Archivo por defecto ./service_account.json
 */
const getGoogleCredentials = () => {
    // Opción 1: JSON directo desde variable de entorno (mejor para Docker)
    if (state.googleCredentialsJson) {
        try {
            return {
                credentials: JSON.parse(state.googleCredentialsJson)
            };
        } catch (error) {
            console.error('Error parsing GOOGLE_CREDENTIALS_JSON:', error.message);
        }
    }

    // Opción 2: Path al archivo desde variable de entorno
    if (state.googleKeyFilename) {
        return {
            keyFilename: state.googleKeyFilename
        };
    }

    // Opción 3: Archivo por defecto
    return {
        keyFilename: './service_account.json'
    };
};

module.exports = { state, getGoogleCredentials };