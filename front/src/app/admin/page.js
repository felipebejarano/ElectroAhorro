"use client";

import { useEffect, useState } from "react";
import Encabezado from "../../componentes/Encabezado";
import {
  obtenerProductos,
  crearProducto,
  eliminarProducto,
  obtenerPedidos,
} from "../lib/api";

const FORMULARIO_INICIAL = {
  codigo: "",
  nombre: "",
  categoria: "iluminacion",
  precio: "",
  ahorro_mensual: "",
  stock: "",
};

function formatearPesos(valor) {
  return "$" + Math.round(Number(valor) || 0).toLocaleString("es-CO");
}

export default function AdminPage() {
  const [productos, setProductos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [form, setForm] = useState(FORMULARIO_INICIAL);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [errorApi, setErrorApi] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");

  async function cargarDatos() {
    setCargando(true);
    setErrorApi("");
    try {
      const [listaProductos, listaPedidos] = await Promise.all([
        obtenerProductos(),
        obtenerPedidos(),
      ]);
      setProductos(Array.isArray(listaProductos) ? listaProductos : []);
      setPedidos(Array.isArray(listaPedidos) ? listaPedidos : []);
    } catch (error) {
      setErrorApi(
        error.message ||
          "No se pudo conectar con la API en http://localhost:3001. Verifica que el servidor esté activo."
      );
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarDatos();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorApi("");
    setMensajeExito("");
    setGuardando(true);

    try {
      const payload = {
        codigo: form.codigo.trim(),
        nombre: form.nombre.trim(),
        categoria: form.categoria.trim(),
        precio: Number(form.precio),
        ahorro_mensual: Number(form.ahorro_mensual),
        stock: Number(form.stock),
      };

      const creado = await crearProducto(payload);
      setMensajeExito(`Producto "${creado.nombre}" (${creado.codigo}) creado correctamente.`);
      setForm(FORMULARIO_INICIAL);
      await cargarDatos();
    } catch (error) {
      setErrorApi(error.message || "No se pudo crear el producto.");
    } finally {
      setGuardando(false);
    }
  }

  async function handleEliminar(id, nombre) {
    setErrorApi("");
    setMensajeExito("");
    try {
      await eliminarProducto(id);
      setMensajeExito(`Producto "${nombre}" eliminado.`);
      setProductos((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      setErrorApi(error.message || "No se pudo eliminar el producto.");
    }
  }

  return (
    <>
      <Encabezado
        titulo="ElectroAhorro — Administración"
        subtitulo="Crea nuevos productos de ahorro energético y gestiona el inventario"
      />

      <main className="container py-4">
        {mensajeExito && (
          <div className="alert alert-success" role="alert">
            {mensajeExito}
          </div>
        )}

        {errorApi && (
          <div className="alert alert-danger" role="alert">
            {errorApi}
          </div>
        )}

        <section className="card shadow-sm mb-4">
          <div className="card-body">
            <h2 className="h5 fw-bold mb-3">Crear nuevo producto</h2>
            <form onSubmit={handleSubmit} className="row g-3">
              <div className="col-12 col-md-2">
                <label htmlFor="codigo" className="form-label small fw-semibold">
                  Código
                </label>
                <input
                  id="codigo"
                  name="codigo"
                  type="text"
                  className="form-control campo-control"
                  placeholder="EA009"
                  value={form.codigo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12 col-md-4">
                <label htmlFor="nombre" className="form-label small fw-semibold">
                  Nombre
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  className="form-control campo-control"
                  placeholder="Sensor crepuscular"
                  value={form.nombre}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12 col-md-2">
                <label htmlFor="categoria" className="form-label small fw-semibold">
                  Categoría
                </label>
                <select
                  id="categoria"
                  name="categoria"
                  className="form-select campo-control"
                  value={form.categoria}
                  onChange={handleChange}
                >
                  <option value="iluminacion">Iluminación</option>
                  <option value="automatizacion">Automatización</option>
                  <option value="medidores">Medidores</option>
                  <option value="climatizacion">Climatización</option>
                  <option value="renovables">Renovables</option>
                  <option value="aislamiento">Aislamiento</option>
                </select>
              </div>

              <div className="col-6 col-md-1">
                <label htmlFor="precio" className="form-label small fw-semibold">
                  Precio
                </label>
                <input
                  id="precio"
                  name="precio"
                  type="number"
                  min="1"
                  className="form-control campo-control"
                  value={form.precio}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-6 col-md-2">
                <label htmlFor="ahorro_mensual" className="form-label small fw-semibold">
                  Ahorro/mes
                </label>
                <input
                  id="ahorro_mensual"
                  name="ahorro_mensual"
                  type="number"
                  min="0"
                  className="form-control campo-control"
                  value={form.ahorro_mensual}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-6 col-md-1">
                <label htmlFor="stock" className="form-label small fw-semibold">
                  Stock
                </label>
                <input
                  id="stock"
                  name="stock"
                  type="number"
                  min="0"
                  step="1"
                  className="form-control campo-control"
                  value={form.stock}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12">
                <button type="submit" className="btn btn-primary fw-semibold" disabled={guardando}>
                  {guardando ? "Guardando..." : "Crear producto"}
                </button>
              </div>
            </form>
          </div>
        </section>

        <section className="card shadow-sm mb-4">
          <div className="card-body">
            <h2 className="h5 fw-bold mb-3">Productos registrados</h2>
            {cargando ? (
              <p className="text-muted mb-0">Cargando inventario...</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-striped table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Código</th>
                      <th>Nombre</th>
                      <th>Categoría</th>
                      <th>Precio</th>
                      <th>Ahorro/mes</th>
                      <th>Stock</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productos.map((p) => (
                      <tr key={p.id}>
                        <td className="fw-semibold">{p.codigo}</td>
                        <td>{p.nombre}</td>
                        <td className="text-capitalize">{p.categoria}</td>
                        <td>{formatearPesos(p.precio)}</td>
                        <td className="text-success">{formatearPesos(p.ahorro_mensual)}</td>
                        <td>{p.stock}</td>
                        <td>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleEliminar(p.id, p.nombre)}
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        <section className="card shadow-sm">
          <div className="card-body">
            <h2 className="h5 fw-bold mb-3">Pedidos confirmados</h2>
            {pedidos.length === 0 ? (
              <p className="text-muted small mb-0">Aún no hay pedidos registrados.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-sm table-bordered align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>ID</th>
                      <th>Cliente</th>
                      <th>Fecha</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pedidos.map((ped) => (
                      <tr key={ped.id}>
                        <td>#{ped.id}</td>
                        <td>{ped.cliente}</td>
                        <td>{new Date(ped.fecha).toLocaleString("es-CO")}</td>
                        <td className="fw-semibold">{formatearPesos(ped.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}