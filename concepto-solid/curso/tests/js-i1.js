export default (m) => {
  const f = (n) => typeof m[n] === "function" || "Exporta " + n + "().";
  return [
    ["Existe montarTitulo()", () => f("montarTitulo")],
    ["montarTitulo solo pide el título", () => m.montarTitulo({ titulo: "Hola" }) === "<h2>Hola</h2>" || "Debe devolver <h2>Hola</h2>."],
    ["Existe montarAccion()", () => f("montarAccion")],
    ["montarAccion solo pide etiqueta y alPulsar", () => { const fn = () => {}; const b = m.montarAccion({ etiqueta: "Ok", alPulsar: fn }); return (b && b.textContent === "Ok" && b.onclick === fn) || "Debe devolver un botón con el texto y el onclick."; }],
    ["montarTarjeta no exige pdf, audio ni mapa", () => m.montarTarjeta({ titulo: "Hola" }) === "<article><h2>Hola</h2></article>" || "Solo con título debe devolver <article><h2>Hola</h2></article>."],
  ];
};
