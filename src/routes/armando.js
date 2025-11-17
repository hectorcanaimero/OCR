const express = require('express');
const ctrl = require('../controllers/ocr');

const router = express.Router();

router.post('/', ctrl.getData);

module.exports = router;