import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const archivoSql = new URL("../datos/tienda.sql", import.meta.url);
const archivoBd = new URL("../datos/tienda.db", import.meta.url);

const sql = readFileSync(archivoSql, "utf8");
const bd = new DatabaseSync(archivoBd);

bd.exec(sql);

const totalProductos = bd.prepare("SELECT COUNT(*) AS total FROM productos").get();
const totalPedidos = bd.prepare("SELECT COUNT(*) AS total FROM pedidos").get();

console.log(
  `Base de datos creada en api/datos/tienda.db con ${totalProductos.total} productos y ${totalPedidos.total} pedidos.`
);

bd.close();