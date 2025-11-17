const state = {
    port: process.env.PORT,
    openai: process.env.OPENAI_API_KEY,
    authUsername: process.env.AUTH_USERNAME,
    authPassword: process.env.AUTH_PASSWORD,
}

module.exports = { state };