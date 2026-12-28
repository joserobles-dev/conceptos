export default (m) => {
  return [
    ["Existe crearPedidos()", () => typeof m.crearPedidos === "function" || "Exporta crearPedidos()."],
    ["Solo expone crear y total", () => JSON.stringify(Object.keys(m.crearPedidos()).sort()) === '["crear","total"]' || "La API pública debe ser solo { crear, total }."],
    ["Los datos internos no se ven", () => { const p = m.crearPedidos(); return (p.datos === undefined && p.aplicarIva === undefined) || "datos y aplicarIva deben quedar privados."; }],
    ["total() suma los pedidos con IVA", () => { const p = m.crearPedidos(); p.crear(100); p.crear(50); return Math.abs(p.total() - 181.5) < 0.001 || "100 + 50 con IVA del 21 % = 181,5."; }],
    ["Con ningún pedido, el total es 0", () => m.crearPedidos().total() === 0 || "Sin pedidos, total() = 0."],
    ["Cada módulo tiene sus propios datos", () => { const a = m.crearPedidos(), b = m.crearPedidos(); a.crear(100); return b.total() === 0 || "Dos módulos no deben compartir datos."; }],
  ];
};
