"use client";

function formatearPesos(valor) {
  return "$" + Math.round(Number(valor) || 0).toLocaleString("es-CO");
}

export default function TarjetaProducto({ producto, onAgregar }) {
  const {
    id,
    codigo,
    nombre,
    categoria,
    precio,
    ahorro_mensual: ahorroMensual,
    meses_retorno: mesesRetorno,
    stock,
  } = producto;

  const ahorroCalc = Number(ahorroMensual) || 0;
  const precioNum = Number(precio) || 0;
  const retornoEstimado =
    mesesRetorno ?? (ahorroCalc > 0 ? Number((precioNum / ahorroCalc).toFixed(1)) : null);

  return (
    <article
      className="tarjeta-producto shadow-sm"
      data-categoria={categoria}
      data-destacado={ahorroCalc >= 15000 ? "true" : "false"}
    >
      <div>
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="badge bg-secondary text-uppercase">{categoria}</span>
          <small className="text-muted fw-semibold">{codigo}</small>
        </div>
        <h2 className="h6 fw-bold mb-2">{nombre}</h2>
        <p className="fw-bold text-primary fs-5 mb-1">{formatearPesos(precioNum)}</p>
        <p className="text-success small fw-semibold mb-1">
          Ahorro estimado: {formatearPesos(ahorroCalc)} / mes
        </p>
        <p className="text-muted small mb-2">
          {retornoEstimado
            ? `Se paga en ~${retornoEstimado} meses de ahorro`
            : "Retorno no calculable"}
        </p>
      </div>

      <div className="d-flex justify-content-between align-items-center pt-2 border-top">
        <span className="small text-muted">Stock: {stock}</span>
        <button
          type="button"
          className="btn btn-sm btn-primary"
          disabled={stock <= 0}
          onClick={() => onAgregar(producto)}
        >
          {stock > 0 ? "Agregar al carrito" : "Agotado"}
        </button>
      </div>
    </article>
  );
}