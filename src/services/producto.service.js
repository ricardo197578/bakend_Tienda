const Producto = require('../models/producto.model');
const repo = require('../repositories/producto.repository');

const obtenerProductos = async () => {
  return await repo.getAll();
};

const obtenerProductoPorId = async (id) => {
  const producto = await repo.getById(id);
  if (!producto) throw new Error("Producto no encontrado");
  return producto;
};

const crearProducto = async (data) => {
  const producto = new Producto(data);
  producto.validar();

  return await repo.create(producto);
};

const actualizarProducto = async (id, data) => {
  const producto = new Producto(data);
  producto.validar();

  const actualizado = await repo.update(id, producto);
  if (!actualizado) throw new Error("Producto no encontrado");

  return actualizado;
};

const eliminarProducto = async (id) => {
  return await repo.remove(id);
};

module.exports = {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto
};
