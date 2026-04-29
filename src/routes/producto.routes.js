const express = require('express');
const router = express.Router();
const controller = require('../controllers/producto.controller');

router.get('/productos', controller.getProductos);
router.get('/productos/:id', controller.getProducto);
router.post('/productos', controller.postProducto);
router.put('/productos/:id', controller.putProducto);
router.delete('/productos/:id', controller.deleteProducto);

module.exports = router;
