export default (m) => {
  const repo = (precio) => { const r = { llamadas: [] }; r.buscar = (id) => { r.llamadas.push(id); return { id, precio }; }; return r; };
  return [
    ["Existe precioConDescuento()", () => typeof m.precioConDescuento === "function" || "Exporta precioConDescuento(producto, cliente)."],
    ["Cliente VIP: 20 % menos", () => m.precioConDescuento({ precio: 100 }, { vip: true }) === 80 || "100 para un VIP = 80."],
    ["Cliente normal: el mismo precio", () => m.precioConDescuento({ precio: 100 }, { vip: false }) === 100 || "100 para un cliente normal = 100."],
    ["Existe crearPrecioFinal()", () => typeof m.crearPrecioFinal === "function" || "Exporta crearPrecioFinal(repo)."],
    ["Usa el repositorio que le dan", () => { const r = repo(50); const pf = m.crearPrecioFinal(r); return (pf(7, { vip: true }) === 40 && r.llamadas[0] === 7) || "Con un repo de precio 50 y un VIP, el resultado es 40 y busca el id 7."; }],
    ["Con otro repositorio, otro precio", () => m.crearPrecioFinal(repo(200))(1, { vip: false }) === 200 || "Un repositorio distinto debe dar su propio precio."],
  ];
};
