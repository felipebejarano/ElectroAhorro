"use client";

export default function Filtros({
  categorias = [],
  categoriaSeleccionada = "todas",
  busqueda = "",
  onCambiarCategoria,
  onCambiarBusqueda,
}) {
  return (
    <section className="card shadow-sm mb-4" aria-label="Filtros y búsqueda">
      <div className="card-body">
        <div className="row g-3 align-items-end">
          <div className="col-12 col-md-6">
            <label htmlFor="buscador-productos" className="form-label fw-semibold">
              Buscar producto
            </label>
            <input
              id="buscador-productos"
              type="text"
              className="form-control campo-control"
              placeholder="Ej. Bombillo LED, regleta, medidor..."
              value={busqueda}
              onChange={(e) => onCambiarBusqueda(e.target.value)}
            />
          </div>
          <div className="col-12 col-md-6">
            <label htmlFor="filtro-categoria" className="form-label fw-semibold">
              Categoría
            </label>
            <select
              id="filtro-categoria"
              className="form-select campo-control"
              value={categoriaSeleccionada}
              onChange={(e) => onCambiarCategoria(e.target.value)}
            >
              <option value="todas">Todas las categorías</option>
              {categorias.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </section>
  );
}