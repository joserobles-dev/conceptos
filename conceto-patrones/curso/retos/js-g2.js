// Hoy guardarPedido() guarda en pedidos pero si falla avisar(), el pedido queda sin aviso.
// Implementa crearOutbox(db):
// - guardarConAviso(pedido, evento): dentro de db.transaccion(() => { ... }) guarda en db.pedidos y en db.outbox ({ tipo: evento, enviado: false })
// - procesarPendientes(enviar): recorre db.outbox pendientes, llama a enviar(aviso) y marca enviado = true.

export function crearOutbox(db) {
  return {
    guardarConAviso(pedido, evento) {
      db.pedidos.push(pedido);
    },
    procesarPendientes(enviar) {
      return 0;
    },
  };
}
