"use client";

function formatearPesos(valor) {
  return "$" + Math.round(Number(valor) || 0).toLocaleString("es-CO");
}

export default function Carrito({
  items = [],
  cliente = "",
  onCambiarCliente,
  onQuitarItem,
  onVaciarCarrito,
  onConfirmarPedido,
  enviando = false,
}) {
  const totalCompra = items.reduce(
    (acc, item) => acc + (Number(item.precio) || 0) * (Number(item.cantidad) || 1),
    0
  );

  const ahorroMensualTotal = items.reduce(
    (acc, item) => acc + (Number(item.ahorro_mensual) || 0) * (Number(item.cantidad) || 1),
    0
  );

  const mesesParaPagar =
    ahorroMensualTotal > 0 ? Number((totalCompra / ahorroMensualTotal).toFixed(1)) : null;

  return (
    <aside className="card shadow-sm" aria-label="Carrito de compras">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h5 mb-0 fw-bold">Carrito ({items.reduce((a, b) => a + b.cantidad, 0)})</h2>
          {items.length > 0 && (
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={onVaciarCarrito}
              disabled={enviando}
            >
              Vaciar carrito
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <p className="text-muted small mb-0">Tu carrito está vacío. Agrega productos del catálogo.</p>
        ) : (
          <>
            <ul className="list-group list-group-flush lista-resumen mb-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="list-group-item d-flex justify-content-between align-items-center px-2"
                >
                  <div className="me-2">
                    <div className="fw-semibold small">{item.nombre}</div>
                    <div className="text-muted small">
                      {item.cantidad} x {formatearPesos(item.precio)} · Ahorra{" "}
                      {formatearPesos((Number(item.ahorro_mensual) || 0) * item.cantidad)}/mes
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => onQuitarItem(item.id)}
                    disabled={enviando}
                  >
                    X
                  </button>
                </li>
              ))}
            </ul>

            <div className="border-top pt-3 mb-3">
              <div className="d-flex justify-content-between fw-bold mb-1">
                <span>Total compra:</span>
                <span>{formatearPesos(totalCompra)}</span>
              </div>
              <div className="d-flex justify-content-between text-success small fw-semibold mb-1">
                <span>Ahorro estimado al mes:</span>
                <span>{formatearPesos(ahorroMensualTotal)} / mes</span>
              </div>
              <div className="d-flex justify-content-between text-muted small">
                <span>Tiempo de pago con ahorro:</span>
                <span>
                  {mesesParaPagar !== null
                    ? `${mesesParaPagar} meses`
                    : "Sin ahorro mensual registrado"}
                </span>
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="nombre-cliente" className="form-label small fw-semibold">
                Nombre del cliente
              </label>
              <input
                id="nombre-cliente"
                type="text"
                className="form-control form-control-sm campo-control"
                placeholder="Escribe tu nombre completo"
                value={cliente}
                onChange={(e) => onCambiarCliente(e.target.value)}
                disabled={enviando}
              />
            </div>

            <button
              type="button"
              className="btn btn-success w-100 fw-semibold"
              onClick={onConfirmarPedido}
              disabled={enviando}
            >
              {enviando ? "Confirmando pedido..." : "Confirmar pedido"}
            </button>
          </>
        )}
      </div>
    </aside>
  );
}