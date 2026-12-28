export function validarPedido(pedido) {
  return Boolean(pedido && typeof pedido.email === "string" && pedido.email.includes("@") && Array.isArray(pedido.lineas) && pedido.lineas.length > 0);
}

export function calcularTotal(lineas) {
  const sub = lineas.reduce((a, l) => a + l.precio * l.cantidad, 0);
  return Math.round(sub * 1.21 * 100) / 100;
}

export function pintarResultado(el, texto, ok) {
  if (!el.dataset) el.dataset = {};
  el.dataset.estado = ok ? "ok" : "error";
  el.textContent = texto;
}

export function procesarPedido(pedido, el) {
  if (!validarPedido(pedido)) {
    pintarResultado(el, "Pedido inválido", false);
    return null;
  }
  const total = calcularTotal(pedido.lineas);
  pintarResultado(el, "Total: " + total.toFixed(2) + " €", true);
  return total;
}
