export default (m, { src }) => {
  const s = (src || "").replace(/\/\/.*|\/\*[\s\S]*?\*\//g, "");
  return [
    ["Exporta crearAviso()", () => typeof m.crearAviso === "function" || "Exporta crearAviso(texto)."],
    ["Devuelve el aviso formateado", () => m.crearAviso("Mesa lista") === "Aviso: Mesa lista" || "Debe devolver 'Aviso: Mesa lista'."],
    ["Sin clases ni fábricas", () => !/\bclass\b|Fabrica|Servicio/.test(s) || "Quita la fábrica y la clase intermedia: basta una función."],
  ];
};
