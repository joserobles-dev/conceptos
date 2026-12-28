// RETO JS · YAGNI — formatearPrecio está preparada para varias monedas, formatos y redondeos, pero solo se usa en euros con dos decimales.
// Simplifícala: formatearPrecio(n) → "12,50 €" (euros, dos decimales, coma decimal). Solo el parámetro n.
export function formatearPrecio(n, moneda = "EUR", formato = "es-ES", redondeo = "normal", simbolo = true, espacio = true) {
  const r = redondeo === "arriba" ? Math.ceil(n * 100) / 100 : redondeo === "abajo" ? Math.floor(n * 100) / 100 : Math.round(n * 100) / 100;
  const t = r.toFixed(2).replace(".", ",");
  return simbolo ? t + (espacio ? " " : "") + (moneda === "EUR" ? "€" : "$") : t;
}
