export default (m, { src }) => {
  const s = (src || "").replace(/\/\/.*|\/\*[\s\S]*?\*\//g, "");
  return [
    ["Existe crearDescuentoHora()", () => typeof m.crearDescuentoHora === "function" || "Exporta crearDescuentoHora(reloj)."],
    ["Antes de las 16h aplica 15 % de descuento", () => {
      const fn = m.crearDescuentoHora({ hora: () => 14 });
      return Math.abs(fn(100) - 85) < 0.001 || "A las 14h, 100 debe dar 85.";
    }],
    ["Desde las 16h no aplica descuento", () => {
      const fn = m.crearDescuentoHora({ hora: () => 18 });
      return Math.abs(fn(100) - 100) < 0.001 || "A las 18h, 100 debe dar 100.";
    }],
    ["No usa new Date() directamente", () => !/new\s+Date/.test(s) || "Usa el puerto reloj.hora() en lugar de new Date()."],
  ];
};
