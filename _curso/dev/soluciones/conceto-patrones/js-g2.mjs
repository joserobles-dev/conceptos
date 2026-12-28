export function crearOutbox(db) {
  return {
    guardarConAviso(pedido, evento) {
      db.transaccion(() => {
        db.pedidos.push(pedido);
        db.outbox.push({ tipo: evento, pedido, enviado: false });
      });
    },
    procesarPendientes(enviar) {
      let n = 0;
      for (const aviso of db.outbox) {
        if (!aviso.enviado) {
          enviar(aviso);
          aviso.enviado = true;
          n++;
        }
      }
      return n;
    },
  };
}
