export default (m) => {
  const f = typeof m.crearEmisor === "function";
  return [
    ["Existe crearEmisor()", () => f || "Exporta crearEmisor()."],
    ["Tiene suscribir, emitir y desuscribir", () => { const e = m.crearEmisor(); return (typeof e.suscribir === "function" && typeof e.emitir === "function" && typeof e.desuscribir === "function") || "Devuelve { suscribir, emitir, desuscribir }."; }],
    ["Avisa a todos los suscritos con el dato", () => { const e = m.crearEmisor(); const v = []; e.suscribir((d) => v.push("a" + d)); e.suscribir((d) => v.push("b" + d)); e.emitir(7); return (v.length === 2 && v.includes("a7") && v.includes("b7")) || "Los dos suscritos deben recibir 7."; }],
    ["desuscribir deja de avisar", () => { const e = m.crearEmisor(); let n = 0; const f1 = () => n++; e.suscribir(f1); e.emitir(1); e.desuscribir(f1); e.emitir(2); return n === 1 || "Tras desuscribir, no debe recibir más avisos."; }],
    ["Sin suscriptores no falla", () => { m.crearEmisor().emitir("x"); return true; }],
    ["Dos emisores son independientes", () => { const a = m.crearEmisor(), b = m.crearEmisor(); let n = 0; a.suscribir(() => n++); b.emitir(1); return n === 0 || "Un emisor no debe avisar a los suscritos de otro."; }],
  ];
};
