export default (m, { dom }) => {
  const lineas = [{ precio: 50, cantidad: 2 }];
  const f = (n) => typeof m[n] === "function" || "Exporta la función " + n + ".";
  return [
    ["Existe validarPedido()", () => f("validarPedido")],
    ["Rechaza un email sin @", () => m.validarPedido({ email: "x", lineas }) === false || "Debe devolver false."],
    ["Rechaza un pedido sin líneas", () => m.validarPedido({ email: "a@b.es", lineas: [] }) === false || "Debe devolver false."],
    ["Acepta un pedido correcto", () => m.validarPedido({ email: "a@b.es", lineas }) === true || "Debe devolver true."],
    ["calcularTotal calcula sin pantalla", () => m.calcularTotal(lineas) === 121 || "2 × 50 € con IVA = 121."],
    ["pintarResultado solo pinta", () => { const e = dom(); m.pintarResultado(e, "hola", true); return (e.dataset.estado === "ok" && e.textContent === "hola") || "Debe poner data-estado y el texto."; }],
    ["procesarPedido sigue funcionando", () => { const e = dom(); return (m.procesarPedido({ email: "a@b.es", lineas }, e) === 121 && e.textContent.includes("121.00")) || "Ya no devuelve/pinta lo mismo."; }],
    ["procesarPedido maneja el error", () => { const e = dom(); return (m.procesarPedido({ email: "x", lineas }, e) === null && e.dataset.estado === "error") || "Pedido inválido: devuelve null y marca error."; }],
  ];
};
