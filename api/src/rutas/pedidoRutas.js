import { Router } from "express";
import * as pedidoServicio from "../servicios/pedidoServicio.js";

const rutas = Router();

// GET /api/pedidos
rutas.get("/", (req, res) => {
  res.json(pedidoServicio.listarPedidos());
});

// POST /api/pedidos
rutas.post("/", (req, res) => {
  const resultado = pedidoServicio.crearPedido(req.body ?? {});

  if (resultado.errores) {
    return res.status(400).json({ errores: resultado.errores });
  }

  return res.status(201).json(resultado.pedido);
});

export default rutas;