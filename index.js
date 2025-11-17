require('dotenv').config();
const cors = require('cors');
const express = require('express');

const { state } = require('./src/services/config.service');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/v1', require('./src/routes'));

const PORT = state.port || 3000;
app.listen(PORT, () => console.log('API escutando pela porta: ', PORT));