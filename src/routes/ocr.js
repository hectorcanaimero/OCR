const express = require('express');

const multer = require('multer');
// Configure Multer to store files in memory as buffers
const storage = multer.memoryStorage();

const upload = multer({ storage: storage });

const ctrl = require('../controllers/ocr');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Aplicar autenticación básica a todas las rutas
router.use(authMiddleware);

router.post('/', upload.single('file'), ctrl.sendData);

module.exports = router;