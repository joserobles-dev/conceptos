// RETO JS · S — Esta función cambia por TRES motivos distintos. Sepárala en piezas.
// Debes exportar: validarPedido(pedido), calcularTotal(lineas), pintarResultado(el, texto, ok)
// y procesarPedido debe seguir funcionando igual, pero solo orquestando.
export function procesarPedido(pedido, el) {
  if (!pedido.email?.includes("@") || pedido.lineas.length === 0) {
    el.dataset.estado = "error";
    el.textContent = "Pedido no válido";
    return null;
  }
  let total = 0;
  for (const l of pedido.lineas) total += l.precio * l.cantidad;
  total = Math.round(total * 121) / 100;
  el.dataset.estado = "ok";
  el.textContent = `Total: ${total.toFixed(2)} €`;
  return total;
}
