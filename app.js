const express = require('express');
const logger = require('./middlewares/logger.middleware');
const errorMiddleware = require('./middlewares/error.middleware');
const app = express();

app.use(express.json());

app.use(logger)

app.use('/', require('./routes/users.router'));

app.use(errorMiddleware);


module.exports = app;