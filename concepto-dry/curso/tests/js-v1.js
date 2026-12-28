export default (m, { src }) => {
  const s = (src || "").replace(/\/\/.*|\/\*[\s\S]*?\*\//g, "");
  const c = (a, b) => Math.abs(a - b) < 1e-6;
  return [
    ["Exporta IVA con el valor 0.21", () => m.IVA === 0.21 || "Exporta const IVA = 0.21."],
    ["conIva(100) = 121", () => c(m.conIva(100), 121) || "100 con IVA debe dar 121."],
    ["soloIva(100) = 21", () => c(m.soloIva(100), 21) || "El IVA de 100 son 21."],
    ["sinIva(121) = 100", () => c(m.sinIva(121), 100) || "121 sin IVA debe dar 100."],
    ["El 21 % está escrito una sola vez", () => ((s.match(/0\.21/g) || []).length === 1 && !/1\.21/.test(s)) || "0.21 debe aparecer una sola vez (en IVA) y 1.21 ninguna."],
  ];
};
