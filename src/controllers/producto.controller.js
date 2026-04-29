const service = require('../services/producto.service');

const getProductos = async (req, res, next) => {
  try {
    const productos = await service.obtenerProductos();
    res.json(productos);
  } catch (error) {
    next(error);
  }
};

const getProducto = async (req, res, next) => {
  try {
    const producto = await service.obtenerProductoPorId(req.params.id);
    res.json(producto);
  } catch (error) {
    next(error);
  }
};

const postProducto = async (req, res, next) => {
  try {
    const nuevo = await service.crearProducto(req.body);
    res.status(201).json(nuevo);
  } catch (error) {
    next(error);
  }
};

const putProducto = async (req, res, next) => {
  try {
    const actualizado = await service.actualizarProducto(req.params.id, req.body);
    res.json(actualizado);
  } catch (error) {
    next(error);
  }
};

const deleteProducto = async (req, res, next) => {
  try {
    await service.eliminarProducto(req.params.id);
    res.json({ mensaje: "Producto eliminado" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProductos,
  getProducto,
  postProducto,
  putProducto,
  deleteProducto
};
