export default (m, { src }) => {
  const s = (src || "").replace(/\/\/.*|\/\*[\s\S]*?\*\//g, "");
  const f = (n) => typeof m[n] === "function" || "Exporta " + n + "().";
  return [
    ["Existe tarjeta()", () => f("tarjeta")],
    ["tarjeta pinta nombre y precio", () => m.tarjeta({ nombre: "Gorra", precio: 9 }) === "<div><h3>Gorra</h3><p>9</p></div>" || "Debe devolver <div><h3>Gorra</h3><p>9</p></div>."],
    ["Existe listaTarjetas()", () => f("listaTarjetas")],
    ["listaTarjetas une todas las tarjetas", () => m.listaTarjetas([{ nombre: "A", precio: 1 }, { nombre: "B", precio: 2 }]) === "<div><h3>A</h3><p>1</p></div><div><h3>B</h3><p>2</p></div>" || "Las tarjetas deben ir una detrás de otra."],
    ["Sirve para cualquier número de productos", () => (m.listaTarjetas([1, 2, 3, 4, 5].map((n) => ({ nombre: "p" + n, precio: n }))).match(/<div>/g) || []).length === 5 || "Con 5 productos debe haber 5 tarjetas."],
    ["El bloque HTML está escrito una sola vez", () => (s.match(/<div><h3>/g) || []).length === 1 || "El bloque «<div><h3>» debe aparecer una sola vez."],
  ];
};
