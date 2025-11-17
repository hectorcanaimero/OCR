const OpenAI = require("openai").default;

const { state } = require('../services/config.service');

const openai = new OpenAI({
  apiKey: state.openai, // Ensure this is set securely
});



module.exports = openai;