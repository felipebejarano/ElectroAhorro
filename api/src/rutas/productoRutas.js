import { Router } from "express";
import * as servicio from "../servicios/productoServicio.js";

const rutas = Router();

// GET /api/productos (soporta ?categoria=...)
rutas.get("/", (req, res) => {
  const { categoria } = req.query;
  res.json(servicio.listarProductos(categoria));
});

// GET /api/productos/:id
rutas.get("/:id", (req, res) => {
  const producto = servicio.obtenerProducto(req.params.id);

  if (producto === null) {
    return res.status(400).json({ error: "El ID del producto debe ser un número válido." });
  }

  if (!producto) {
    return res.status(404).json({ error: "Producto no encontrado." });
  }

  return res.json(producto);
});

// POST /api/productos
rutas.post("/", (req, res) => {
  const resultado = servicio.crearProducto(req.body ?? {});

  if (resultado.errores) {
    return res.status(400).json({ errores: resultado.errores });
  }

  return res.status(201).json(resultado.producto);
});

// PUT /api/productos/:id
rutas.put("/:id", (req, res) => {
  const resultado = servicio.actualizarProducto(req.params.id, req.body ?? {});

  if (resultado.errores) {
    return res.status(400).json({ errores: resultado.errores });
  }

  if (resultado.noEncontrado) {
    return res.status(404).json({ error: "Producto no encontrado." });
  }

  return res.json(resultado.producto);
});

// DELETE /api/productos/:id
rutas.delete("/:id", (req, res) => {
  const eliminado = servicio.eliminarProducto(req.params.id);

  if (!eliminado) {
    return res.status(404).json({ error: "Producto no encontrado." });
  }

  return res.status(200).json({ mensaje: "Producto eliminado correctamente." });
});

export default rutas;