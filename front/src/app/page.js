import Link from "next/link";
import Encabezado from "../componentes/Encabezado";

export default function InicioPage() {
  return (
    <>
      <Encabezado
        titulo="ElectroAhorro"
        subtitulo="Soluciones de eficiencia energética para reducir tu factura y enfrentar la variabilidad climática"
      />

      <main className="container py-4">
        <section className="card shadow-sm mb-4">
          <div className="card-body p-4">
            <span className="badge bg-success mb-2">Eficiencia Energética</span>
            <h2 className="h4 fw-bold mb-3">Ahorra energía en tu hogar desde el primer mes</h2>
            <p className="mb-3">
              En <strong>ElectroAhorro</strong> reunimos equipos de iluminación LED, automatización,
              medición y climatización eficiente para disminuir el consumo eléctrico residencial y
              calcular en cuántos meses recuperas tu inversión con el ahorro mensual.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <Link href="/catalogo" className="btn btn-primary fw-semibold">
                Explorar catálogo y carrito
              </Link>
              <Link href="/admin" className="btn btn-outline-secondary fw-semibold">
                Ir a administración
              </Link>
            </div>
          </div>
        </section>

        <section className="card shadow-sm">
          <div className="card-body p-4">
            <h2 className="h5 fw-bold mb-3">Contexto climático: El Niño 2026</h2>
            <p className="mb-2">
              De acuerdo con los boletines y comunicados climáticos oficiales del{" "}
              <strong>IDEAM (Instituto de Hidrología, Meteorología y Estudios Ambientales)</strong> y{" "}
              <strong>NOAA / CPC</strong> durante 2026, los episodios de variabilidad climática
              asociados a <strong>El Niño 2026</strong> implican mayor radiación solar, temperaturas
              más elevadas en varias regiones y reducciones en los aportes hídricos en embalses, lo
              que suele incrementar el uso de ventilación o climatización y hace clave optimizar el
              consumo eléctrico diario.
            </p>
            <p className="text-muted small mb-0">
              Fuente: IDEAM (Boletines de Predicción Climática y Alertas Hidrometeorológicas, 2026) y
              NOAA Climate Prediction Center (El Niño / Southern Oscillation Diagnostic Discussion, 2026).
            </p>
          </div>
        </section>
      </main>
    </>
  );
}