export default (m) => {
  return [
    ["Existe servicioCalcular()", () => typeof m.servicioCalcular === "function" || "Exporta servicioCalcular(base, descuento)."],
    ["servicioCalcular devuelve datos sin HTML", () => {
      const r = m.servicioCalcular(100, 0);
      return Boolean(r && typeof r === "object" && r.base === 100 && Math.abs(r.total - 121) < 0.001) || "Debe devolver { base: 100, total: 121 }.";
    }],
    ["Aplica el descuento antes del IVA", () => {
      const r = m.servicioCalcular(100, 20);
      return Boolean(r && Math.abs(r.total - 96.8) < 0.001) || "(100 - 20) * 1.21 = 96.8.";
    }],
    ["Existe vistaResumen()", () => typeof m.vistaResumen === "function" || "Exporta vistaResumen(datos)."],
    ["vistaResumen pinta el HTML", () => m.vistaResumen({ total: 121 }) === "<p>Total: 121 €</p>" || "Debe devolver '<p>Total: 121 €</p>'."],
  ];
};
