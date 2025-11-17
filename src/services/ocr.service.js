const vision = require('../providers/cloud-vision');

const getData = () => {

}

async function getImage(path) {
    try {
        const [result] = await vision.documentTextDetection(path);
        const fullText = result.fullTextAnnotation?.text || "";
        return fullText.split('\n');
    } catch (error) {
        console.log('GET IMAGE ERROR: ', error);
    }
}


async function getPDF(path) {

}


module.exports = {
    getData,
    getImage
}