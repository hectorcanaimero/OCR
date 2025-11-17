const client = require('../providers/openai');

const processOpenAi = async (text, model='gpt-5') => {
    try {
        const input = setPrompt(text);

        const response = await client.responses.create({ model, input });   
        console.log(response.output_text); 
        return response.output_text;
    } catch (erro) {
        return erro;
    }
}

const processGemini = async () => {}

const setPrompt = (text) => {
    const prompt = `
    Del siguiente texto OCR, extrae únicamente los productos con su nombre, marca y precio.
    Formato JSON: [{ "nombre": "", "marca": "", "precio": "" }] 
    Texto OCR:${text}`;
    return prompt
}


module.exports = {
    processOpenAi,
    processGemini
}