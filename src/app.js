const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const productoRoutes = require('./routes/producto.routes');
app.use('/api', productoRoutes);

const errorHandler = require('./middlewares/error.middleware');
app.use(errorHandler);

module.exports = app;
