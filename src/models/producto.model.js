class Producto {
  constructor({ id, nombre, precio, imagen }) {
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
    this.imagen = imagen;
  }

  validar() {
    if (!this.nombre || this.nombre.trim() === "") {
      throw new Error("El nombre es obligatorio");
    }

    if (typeof this.precio !== "number" || this.precio <= 0) {
      throw new Error("El precio debe ser mayor a 0");
    }
  }
}

module.exports = Producto;
