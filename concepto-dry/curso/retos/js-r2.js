// La regla «envío gratis desde 35 €» está repetida en dos funciones.
// Crea una única función exportada tieneEnvioGratis(subtotal) y úsala en ambas.

export function mensajeBanner(subtotal) {
  return subtotal >= 35 ? "Envío gratis" : "Envío 4,90 €";
}

export function costeEnvio(subtotal) {
  return subtotal >= 35 ? 0 : 4.9;
}
