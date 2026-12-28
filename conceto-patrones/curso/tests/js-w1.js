export default (m) => {
  const montar = () => { const e = { n: 0 }; e.cobrar = (imp) => { e.n++; return "cobro-" + imp + "-" + e.n; }; e.pagar = m.crearCobros(e.cobrar); return e; };
  return [
    ["Existe crearCobros()", () => typeof m.crearCobros === "function" || "Exporta crearCobros(cobrar)."],
    ["Cobra la primera vez", () => { const e = montar(); return (e.pagar("k1", 10) === "cobro-10-1" && e.n === 1) || "La primera vez debe llamar a cobrar(importe)."; }],
    ["La misma clave no vuelve a cobrar", () => { const e = montar(); e.pagar("k1", 10); e.pagar("k1", 10); return e.n === 1 || "Con la misma clave, cobrar debe llamarse una sola vez."; }],
    ["Devuelve el resultado anterior", () => { const e = montar(); const a = e.pagar("k1", 10), b = e.pagar("k1", 10); return a === b || "Debe devolver el mismo resultado que la primera vez."; }],
    ["Claves distintas cobran por separado", () => { const e = montar(); e.pagar("k1", 10); e.pagar("k2", 10); return e.n === 2 || "Cada clave distinta cobra una vez."; }],
    ["Con la misma clave, ignora el importe nuevo", () => { const e = montar(); e.pagar("k1", 10); return e.pagar("k1", 99) === "cobro-10-1" || "La clave ya está vista: devuelve el primer resultado."; }],
  ];
};
