const express = require('express');
const app = express();
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const router = require('./src/routes');
const errorMiddleware = require('./src/middleware/errorMiddleware');

dotenv.config();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(router);
app.use(errorMiddleware);

module.exports = app;