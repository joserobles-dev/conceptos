// RETO JS · DRY (estructura) — El mismo bloque de HTML está copiado tres veces.
// Crea y exporta: tarjeta({ nombre, precio }) → "<div><h3>NOMBRE</h3><p>PRECIO</p></div>"
// y listaTarjetas(productos) → las tarjetas de todos los productos, una detrás de otra (sirve para cualquier número).
export function listaTresProductos(a, b, c) {
  let html = "";
  html += "<div><h3>" + a.nombre + "</h3><p>" + a.precio + "</p></div>";
  html += "<div><h3>" + b.nombre + "</h3><p>" + b.precio + "</p></div>";
  html += "<div><h3>" + c.nombre + "</h3><p>" + c.precio + "</p></div>";
  return html;
}
