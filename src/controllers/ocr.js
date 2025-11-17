const vision = require('../services/ocr.service');
const llm = require('../services/llm.service');

const getData = async (req, res) => {
    try {
        const { body } = req;
        return res.status(200).send({ message: 'Tamos junto' });   
    } catch(error) {
        return res.status(error.status).send(error);
    }
}

const sendData = async (req, res) => {
    try {
        const { body, file } = req;
        if (body.type === 'image') {
            const imageBuffer = file.buffer;
            const payload = await processImage(imageBuffer);
            // const payload = await llm.processOpenAi(ocrData);
            return res.status(200).send({ payload });
        }
        return processPDF(req, res);
    } catch(error) {
        return res.status(error.status).send(error);
    }
}

const processImage = async (input) => {
    try {
        const ocrData = await vision.getImage(input);
        // const payload = await llm.processOpenAi(ocrData);
        return ocrData;
    } catch(error) {
        console.log(error);
    } 

}

const processPDF = async () => {}



module.exports = {
    getData,
    sendData
}