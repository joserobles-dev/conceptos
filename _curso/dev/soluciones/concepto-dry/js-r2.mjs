export function tieneEnvioGratis(subtotal) {
  return subtotal >= 35;
}

export function mensajeBanner(subtotal) {
  return tieneEnvioGratis(subtotal) ? "Envío gratis" : "Envío 4,90 €";
}

export function costeEnvio(subtotal) {
  return tieneEnvioGratis(subtotal) ? 0 : 4.9;
}
