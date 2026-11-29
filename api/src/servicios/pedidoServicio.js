import * as pedidoRepositorio from "../repositorios/pedidoRepositorio.js";

export function listarPedidos() {
  return pedidoRepositorio.listarPedidos().map((p) => ({
    ...p,
    items: JSON.parse(p.items_json || "[]"),
  }));
}

export function crearPedido(datos) {
  const errores = [];

  if (typeof datos.cliente !== "string" || datos.cliente.trim() === "") {
    errores.push("El nombre del cliente es obligatorio.");
  }

  if (!Array.isArray(datos.items) || datos.items.length === 0) {
    errores.push("El pedido debe incluir al menos un producto.");
  }

  if (errores.length > 0) {
    return { errores };
  }

  let totalCalculado = 0;
  for (const item of datos.items) {
    const cantidad = Number(item.cantidad) || 1;
    const precio = Number(item.precio) || 0;
    if (cantidad <= 0 || precio <= 0) {
      return { errores: ["Cada producto del pedido debe tener precio y cantidad válidos."] };
    }
    totalCalculado += cantidad * precio;
  }

  const pedido = {
    cliente: datos.cliente.trim(),
    fecha: new Date().toISOString(),
    total: totalCalculado,
    items_json: JSON.stringify(datos.items),
  };

  const creado = pedidoRepositorio.crearPedido(pedido);
  return {
    pedido: {
      ...creado,
      items: JSON.parse(creado.items_json || "[]"),
    },
  };
}