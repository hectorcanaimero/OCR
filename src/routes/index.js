const epxress = require('express');

const router = epxress.Router();

const fs = require('fs');

const pathRouter = `${__dirname}`;

const removeExtension = (fileName) => fileName.split('.').shift();

const loadsPath = [];

fs.readdirSync(pathRouter).filter((file) => {
    const fileWithOutExt = removeExtension(file);
    const skip = ['index'].includes(fileWithOutExt);
    if (!skip) {
        loadsPath.push(fileWithOutExt);
        router.use(`/${fileWithOutExt}`, require(`./${fileWithOutExt}`));
    }
});

console.log('Load Routes: ', loadsPath);

router.get('index', (req, res) => res.send({ version: 'v1' }));

module.exports = router;