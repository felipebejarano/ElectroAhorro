const API_BASE = "http://localhost:3001/api";

async function manejarRespuesta(respuesta, mensajePorDefecto) {
  let datos = null;
  try {
    datos = await respuesta.json();
  } catch {
    datos = null;
  }

  if (!respuesta.ok) {
    const detalleErrores = Array.isArray(datos?.errores)
      ? datos.errores.join(" ")
      : datos?.error || mensajePorDefecto;
    throw new Error(detalleErrores);
  }

  return datos;
}

export async function obtenerProductos(categoria = "") {
  const url =
    categoria && categoria !== "todas"
      ? `${API_BASE}/productos?categoria=${encodeURIComponent(categoria)}`
      : `${API_BASE}/productos`;

  const respuesta = await fetch(url, { cache: "no-store" });
  return manejarRespuesta(respuesta, "No se pudieron cargar los productos.");
}

export async function crearProducto(producto) {
  const respuesta = await fetch(`${API_BASE}/productos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(producto),
  });
  return manejarRespuesta(respuesta, "No se pudo crear el producto.");
}

export async function eliminarProducto(id) {
  const respuesta = await fetch(`${API_BASE}/productos/${id}`, {
    method: "DELETE",
  });
  return manejarRespuesta(respuesta, "No se pudo eliminar el producto.");
}

export async function obtenerPedidos() {
  const respuesta = await fetch(`${API_BASE}/pedidos`, { cache: "no-store" });
  return manejarRespuesta(respuesta, "No se pudieron cargar los pedidos.");
}

export async function crearPedido(pedido) {
  const respuesta = await fetch(`${API_BASE}/pedidos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pedido),
  });
  return manejarRespuesta(respuesta, "No se pudo confirmar el pedido.");
}