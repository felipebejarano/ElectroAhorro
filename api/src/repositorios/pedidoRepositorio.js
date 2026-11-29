import { DatabaseSync } from "node:sqlite";

const bd = new DatabaseSync(new URL("../../datos/tienda.db", import.meta.url));

export function listarPedidos() {
  return bd
    .prepare("SELECT id, cliente, fecha, total, items_json FROM pedidos ORDER BY id DESC")
    .all();
}

export function crearPedido(pedido) {
  const info = bd
    .prepare(
      "INSERT INTO pedidos (cliente, fecha, total, items_json) VALUES (?, ?, ?, ?)"
    )
    .run(pedido.cliente, pedido.fecha, pedido.total, pedido.items_json);
  return bd
    .prepare("SELECT id, cliente, fecha, total, items_json FROM pedidos WHERE id = ?")
    .get(Number(info.lastInsertRowid));
}