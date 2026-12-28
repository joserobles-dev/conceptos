// La capa de negocio calcula el total y a la vez devuelve HTML mezclado.
// Separa en dos funciones exportadas:
// - servicioCalcular(base, descuento): devuelve { base, total } con total = (base - descuento) * 1.21 (redondeado a 2 decimales)
// - vistaResumen(datos): devuelve "<p>Total: " + datos.total + " €</p>"

export function servicioCalcular(base, descuento) {
  const total = Math.round((base - descuento) * 1.21 * 100) / 100;
  return "<p>Total: " + total + " €</p>";
}
