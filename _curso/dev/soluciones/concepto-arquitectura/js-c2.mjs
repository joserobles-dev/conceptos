export function servicioCalcular(base, descuento) {
  const total = Math.round((base - descuento) * 1.21 * 100) / 100;
  return { base, total };
}

export function vistaResumen(datos) {
  return "<p>Total: " + datos.total + " €</p>";
}
