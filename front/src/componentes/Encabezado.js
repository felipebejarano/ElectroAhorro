import Link from "next/link";

export default function Encabezado({ titulo = "ElectroAhorro", subtitulo = "Eficiencia energética y ahorro real" }) {
  return (
    <header id="encabezado-principal">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
        <div>
          <h1 className="h3 mb-1 fw-bold">{titulo}</h1>
          <p className="mb-0 small">{subtitulo}</p>
        </div>
        <nav className="menu-principal" aria-label="Navegación principal">
          <Link href="/">Inicio</Link>
          <Link href="/catalogo">Catálogo</Link>
          <Link href="/admin">Administración</Link>
        </nav>
      </div>
    </header>
  );
}