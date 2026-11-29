import * as repositorio from "../repositorios/productoRepositorio.js";

function enriquecerProducto(producto) {
  const ahorroMensual = Number(producto.ahorro_mensual) || 0;
  const precio = Number(producto.precio) || 0;
  const ahorroAnual = ahorroMensual * 12;
  const mesesRetorno =
    ahorroMensual > 0 ? Number((precio / ahorroMensual).toFixed(1)) : null;

  return {
    ...producto,
    ahorro_anual: ahorroAnual,
    meses_retorno: mesesRetorno,
  };
}

function validarProducto(datos, esCreacion) {
  const errores = [];

  if (esCreacion) {
    if (
      typeof datos.codigo !== "string" ||
      datos.codigo.trim() === "" ||
      datos.codigo.trim().length > 15
    ) {
      errores.push("El código es obligatorio y debe tener máximo 15 caracteres.");
    }
  }

  if (typeof datos.nombre !== "string" || datos.nombre.trim() === "") {
    errores.push("El nombre del producto es obligatorio.");
  }

  if (typeof datos.categoria !== "string" || datos.categoria.trim() === "") {
    errores.push("La categoría es obligatoria.");
  }

  if (typeof datos.precio !== "number" || Number.isNaN(datos.precio) || datos.precio <= 0) {
    errores.push("El precio debe ser un número mayor que 0.");
  }

  if (
    typeof datos.ahorro_mensual !== "number" ||
    Number.isNaN(datos.ahorro_mensual) ||
    datos.ahorro_mensual < 0
  ) {
    errores.push("El ahorro mensual debe ser un número mayor o igual que 0.");
  }

  if (!Number.isInteger(datos.stock) || datos.stock < 0) {
    errores.push("El stock debe ser un número entero mayor o igual que 0.");
  }

  return errores;
}

export function listarProductos(categoria) {
  return repositorio.listar(categoria).map(enriquecerProducto);
}

export function obtenerProducto(id) {
  const idNum = Number(id);
  if (!Number.isInteger(idNum) || idNum <= 0) {
    return null;
  }
  const producto = repositorio.buscarPorId(idNum);
  return producto ? enriquecerProducto(producto) : undefined;
}

export function crearProducto(datos) {
  const errores = validarProducto(datos, true);
  if (errores.length > 0) {
    return { errores };
  }

  const codigoLimpio = datos.codigo.trim().toUpperCase();
  if (repositorio.buscarPorCodigo(codigoLimpio)) {
    return { errores: [`Ya existe un producto con el código ${codigoLimpio}.`] };
  }

  const nuevo = {
    codigo: codigoLimpio,
    nombre: datos.nombre.trim(),
    categoria: datos.categoria.trim().toLowerCase(),
    precio: datos.precio,
    ahorro_mensual: datos.ahorro_mensual,
    stock: datos.stock,
  };

  const creado = repositorio.crear(nuevo);
  return { producto: enriquecerProducto(creado) };
}

export function actualizarProducto(id, datos) {
  const idNum = Number(id);
  if (!Number.isInteger(idNum) || idNum <= 0) {
    return { noEncontrado: true };
  }

  const errores = validarProducto(datos, false);
  if (errores.length > 0) {
    return { errores };
  }

  const cambios = {
    nombre: datos.nombre.trim(),
    categoria: datos.categoria.trim().toLowerCase(),
    precio: datos.precio,
    ahorro_mensual: datos.ahorro_mensual,
    stock: datos.stock,
  };

  const actualizado = repositorio.actualizar(idNum, cambios);
  if (!actualizado) {
    return { noEncontrado: true };
  }

  const productoActualizado = repositorio.buscarPorId(idNum);
  return { producto: enriquecerProducto(productoActualizado) };
}

export function eliminarProducto(id) {
  const idNum = Number(id);
  if (!Number.isInteger(idNum) || idNum <= 0) {
    return false;
  }
  return repositorio.eliminar(idNum);
}