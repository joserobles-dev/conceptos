export default (m, { src }) => {
  const s = (src || "").replace(/\/\/.*|\/\*[\s\S]*?\*\//g, "");
  const orig = [{ n: "b", precio: 3 }, { n: "a", precio: 1 }, { n: "c", precio: 2 }];
  return [
    ["Existe ordenarPorPrecio()", () => typeof m.ordenarPorPrecio === "function" || "Exporta ordenarPorPrecio(productos)."],
    ["Ordena de menor a mayor precio", () => JSON.stringify(m.ordenarPorPrecio(orig).map((p) => p.n)) === '["a","c","b"]' || "Orden esperado: a, c, b."],
    ["No modifica el original", () => { m.ordenarPorPrecio(orig); return JSON.stringify(orig.map((p) => p.n)) === '["b","a","c"]' || "El array original no debe cambiar."; }],
    ["Funciona con una lista vacía", () => m.ordenarPorPrecio([]).length === 0 || "Con [] debe devolver []."],
    ["Sin bucles manuales", () => !/\b(for|while)\s*\(/.test(s) || "Usa lo que ya trae JavaScript (sort, toSorted) en lugar de for o while."],
  ];
};
