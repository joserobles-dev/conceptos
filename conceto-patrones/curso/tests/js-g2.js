export default (m) => {
  const crearDb = () => {
    const db = {
      pedidos: [],
      outbox: [],
      transaccion(fn) {
        const snapP = [...this.pedidos];
        const snapO = this.outbox.map((x) => ({ ...x }));
        try {
          fn();
        } catch (e) {
          this.pedidos = snapP;
          this.outbox = snapO;
          throw e;
        }
      },
    };
    return db;
  };
  return [
    ["Existe crearOutbox()", () => typeof m.crearOutbox === "function" || "Exporta crearOutbox(db)."],
    ["guardarConAviso guarda pedido y evento juntos", () => {
      const db = crearDb();
      const ob = m.crearOutbox(db);
      ob.guardarConAviso({ id: 1 }, "pedido_creado");
      return Boolean(db.pedidos.length === 1 && db.outbox.length === 1 && db.outbox[0].tipo === "pedido_creado" && db.outbox[0].enviado === false) || "Debe guardar el pedido y un aviso con enviado: false.";
    }],
    ["Usa db.transaccion para guardar ambos a la vez", () => {
      let usoTx = false;
      const db = crearDb();
      const orig = db.transaccion.bind(db);
      db.transaccion = (fn) => { usoTx = true; return orig(fn); };
      m.crearOutbox(db).guardarConAviso({ id: 2 }, "pedido_creado");
      return usoTx || "Debe ejecutar ambos guardados dentro de db.transaccion().";
    }],
    ["procesarPendientes envía los pendientes y los marca", () => {
      const db = crearDb();
      const ob = m.crearOutbox(db);
      ob.guardarConAviso({ id: 1 }, "a");
      ob.guardarConAviso({ id: 2 }, "b");
      const enviados = [];
      const n = ob.procesarPendientes((aviso) => enviados.push(aviso.tipo));
      const n2 = ob.procesarPendientes((aviso) => enviados.push(aviso.tipo));
      return Boolean(n === 2 && n2 === 0 && enviados.length === 2 && db.outbox.every((x) => x.enviado === true)) || "Debe enviar solo los no enviados, marcarlos enviado=true y devolver cuántos envió.";
    }],
  ];
};
