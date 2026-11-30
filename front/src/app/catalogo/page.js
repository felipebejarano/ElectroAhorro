"use client";

import { useEffect, useMemo, useState } from "react";
import Encabezado from "../../componentes/Encabezado";
import Filtros from "../../componentes/Filtros";
import TarjetaProducto from "../../componentes/TarjetaProducto";
import Carrito from "../../componentes/Carrito";
import { obtenerProductos, crearPedido } from "../lib/api";

export default function CatalogoPage() {
  const [productos, setProductos] = useState([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("todas");
  const [busqueda, setBusqueda] = useState("");
  const [carrito, setCarrito] = useState([]);
  const [cliente, setCliente] = useState("");
  const [cargando, setCargando] = useState(true);
  const [errorApi, setErrorApi] = useState("");
  const [mensajeEstado, setMensajeEstado] = useState("");
  const [enviandoPedido, setEnviandoPedido] = useState(false);

  useEffect(() => {
    let activo = true;

    async function cargar() {
      setCargando(true);
      setErrorApi("");
      try {
        const data = await obtenerProductos(categoriaSeleccionada);
        if (activo) {
          setProductos(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        if (activo) {
          setErrorApi(
            error.message ||
              "No fue posible conectar con la API en http://localhost:3001. Verifica que el servidor esté encendido."
          );
          setProductos([]);
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    cargar();
    return () => {
      activo = false;
    };
  }, [categoriaSeleccionada]);

  const categorias = useMemo(() => {
    const setCats = new Set(productos.map((p) => p.categoria).filter(Boolean));
    return Array.from(setCats);
  }, [productos]);

  const productosFiltrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    if (!termino) return productos;
    return productos.filter(
      (p) =>
        p.nombre.toLowerCase().includes(termino) ||
        p.codigo.toLowerCase().includes(termino) ||
        p.categoria.toLowerCase().includes(termino)
    );
  }, [productos, busqueda]);

  function handleAgregarAlCarrito(producto) {
    setMensajeEstado("");
    setCarrito((prev) => {
      const existente = prev.find((item) => item.id === producto.id);
      if (existente) {
        return prev.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: producto.id,
          codigo: producto.codigo,
          nombre: producto.nombre,
          precio: Number(producto.precio),
          ahorro_mensual: Number(producto.ahorro_mensual) || 0,
          cantidad: 1,
        },
      ];
    });
  }

  function handleQuitarItem(idProducto) {
    setCarrito((prev) => prev.filter((item) => item.id !== idProducto));
  }

  function handleVaciarCarrito() {
    setCarrito([]);
    setMensajeEstado("");
  }

  async function handleConfirmarPedido() {
    setMensajeEstado("");
    setErrorApi("");

    if (!cliente.trim()) {
      setErrorApi("Por favor ingresa el nombre del cliente antes de confirmar el pedido.");
      return;
    }

    if (carrito.length === 0) {
      setErrorApi("El carrito está vacío.");
      return;
    }

    setEnviandoPedido(true);
    try {
      const pedidoCreado = await crearPedido({
        cliente: cliente.trim(),
        items: carrito,
      });
      setMensajeEstado(
        `Pedido #${pedidoCreado.id} confirmado para ${pedidoCreado.cliente} por un total de $${Math.round(
          pedidoCreado.total
        ).toLocaleString("es-CO")}.`
      );
      setCarrito([]);
      setCliente("");
    } catch (error) {
      setErrorApi(error.message || "No se pudo confirmar el pedido.");
    } finally {
      setEnviandoPedido(false);
    }
  }

  return (
    <>
      <Encabezado
        titulo="ElectroAhorro — Catálogo"
        subtitulo="Filtra por categoría, calcula tu ahorro mensual y confirma tu pedido"
      />

      <main className="container py-4">
        {mensajeEstado && (
          <div className="alert alert-success" role="alert">
            {mensajeEstado}
          </div>
        )}

        {errorApi && (
          <div className="alert alert-danger" role="alert">
            {errorApi}
          </div>
        )}

        <Filtros
          categorias={categorias}
          categoriaSeleccionada={categoriaSeleccionada}
          busqueda={busqueda}
          onCambiarCategoria={setCategoriaSeleccionada}
          onCambiarBusqueda={setBusqueda}
        />

        <div className="row g-4 align-items-start">
          <div className="col-12 col-lg-8">
            {cargando ? (
              <div className="card shadow-sm">
                <div className="card-body">Cargando productos desde la API...</div>
              </div>
            ) : productosFiltrados.length === 0 ? (
              <div className="card shadow-sm">
                <div className="card-body">
                  No hay productos que coincidan con el filtro o búsqueda actual.
                </div>
              </div>
            ) : (
              <div className="grid-catalogo">
                {productosFiltrados.map((producto) => (
                  <TarjetaProducto
                    key={producto.id}
                    producto={producto}
                    onAgregar={handleAgregarAlCarrito}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="col-12 col-lg-4">
            <Carrito
              items={carrito}
              cliente={cliente}
              onCambiarCliente={setCliente}
              onQuitarItem={handleQuitarItem}
              onVaciarCarrito={handleVaciarCarrito}
              onConfirmarPedido={handleConfirmarPedido}
              enviando={enviandoPedido}
            />
          </div>
        </div>
      </main>
    </>
  );
}