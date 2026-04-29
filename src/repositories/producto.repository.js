const db = require('../config/database');

const getAll = async () => {
  const result = await db.query('SELECT * FROM productos ORDER BY id DESC');
  return result.rows;
};

const getById = async (id) => {
  const result = await db.query('SELECT * FROM productos WHERE id = $1', [id]);
  return result.rows[0];
};

const create = async (producto) => {
  const { nombre, precio, imagen } = producto;

  const result = await db.query(
    'INSERT INTO productos (nombre, precio, imagen) VALUES ($1, $2, $3) RETURNING *',
    [nombre, precio, imagen]
  );

  return result.rows[0];
};

const update = async (id, producto) => {
  const { nombre, precio, imagen } = producto;

  const result = await db.query(
    `UPDATE productos 
     SET nombre = $1, precio = $2, imagen = $3
     WHERE id = $4
     RETURNING *`,
    [nombre, precio, imagen, id]
  );

  return result.rows[0];
};

const remove = async (id) => {
  await db.query('DELETE FROM productos WHERE id = $1', [id]);
};

module.exports = { getAll, getById, create, update, remove };
