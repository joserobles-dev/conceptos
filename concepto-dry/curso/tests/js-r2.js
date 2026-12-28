export default (m, { src }) => {
  const s = (src || "").replace(/\/\/.*|\/\*[\s\S]*?\*\//g, "");
  return [
    ["Exporta tieneEnvioGratis()", () => typeof m.tieneEnvioGratis === "function" || "Exporta function tieneEnvioGratis(subtotal)."],
    ["tieneEnvioGratis(35) es true y tieneEnvioGratis(34.99) es false", () => Boolean(m.tieneEnvioGratis(35) === true && m.tieneEnvioGratis(34.99) === false) || "Es gratis a partir de 35 € incluidos."],
    ["mensajeBanner usa la regla", () => Boolean(m.mensajeBanner(40) === "Envío gratis" && m.mensajeBanner(20) === "Envío 4,90 €") || "mensajeBanner debe devolver 'Envío gratis' o 'Envío 4,90 €'."],
    ["costeEnvio usa la regla", () => Boolean(m.costeEnvio(35) === 0 && m.costeEnvio(20) === 4.9) || "costeEnvio debe devolver 0 o 4.9."],
    ["El umbral 35 aparece una sola vez", () => (s.match(/\b35\b/g) || []).length === 1 || "35 debe aparecer una sola vez (dentro de tieneEnvioGratis)."],
  ];
};
