import { DatabaseSync } from "node:sqlite";

const bd = new DatabaseSync(new URL("../../datos/tienda.db", import.meta.url));

export function listar(categoria) {
  if (categoria && categoria.trim() !== "") {
    return bd
      .prepare(
        "SELECT id, codigo, nombre, categoria, precio, ahorro_mensual, stock FROM productos WHERE LOWER(categoria) = LOWER(?) ORDER BY id"
      )
      .all(categoria.trim());
  }
  return bd
    .prepare(
      "SELECT id, codigo, nombre, categoria, precio, ahorro_mensual, stock FROM productos ORDER BY id"
    )
    .all();
}

export function buscarPorId(id) {
  return bd
    .prepare(
      "SELECT id, codigo, nombre, categoria, precio, ahorro_mensual, stock FROM productos WHERE id = ?"
    )
    .get(id);
}

export function buscarPorCodigo(codigo) {
  return bd
    .prepare(
      "SELECT id, codigo, nombre, categoria, precio, ahorro_mensual, stock FROM productos WHERE codigo = ?"
    )
    .get(codigo);
}

export function crear(producto) {
  const info = bd
    .prepare(
      "INSERT INTO productos (codigo, nombre, categoria, precio, ahorro_mensual, stock) VALUES (?, ?, ?, ?, ?, ?)"
    )
    .run(
      producto.codigo,
      producto.nombre,
      producto.categoria,
      producto.precio,
      producto.ahorro_mensual,
      producto.stock
    );
  return buscarPorId(Number(info.lastInsertRowid));
}

export function actualizar(id, producto) {
  const resultado = bd
    .prepare(
      "UPDATE productos SET nombre = ?, categoria = ?, precio = ?, ahorro_mensual = ?, stock = ? WHERE id = ?"
    )
    .run(
      producto.nombre,
      producto.categoria,
      producto.precio,
      producto.ahorro_mensual,
      producto.stock,
      id
    );
  return resultado.changes > 0;
}

export function eliminar(id) {
  const resultado = bd.prepare("DELETE FROM productos WHERE id = ?").run(id);
  return resultado.changes > 0;
}