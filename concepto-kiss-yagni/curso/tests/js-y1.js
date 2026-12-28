export default (m, { src }) => {
  const s = (src || "").replace(/\/\/.*|\/\*[\s\S]*?\*\//g, "");
  const params = (s.match(/formatearPrecio\s*(?:=\s*)?(?:async\s*)?\(([^)]*)\)/) || [, ""])[1];
  return [
    ["Existe formatearPrecio()", () => typeof m.formatearPrecio === "function" || "Exporta formatearPrecio(n)."],
    ["12,50 €", () => m.formatearPrecio(12.5) === "12,50 €" || "formatearPrecio(12.5) → «12,50 €»."],
    ["3,00 €", () => m.formatearPrecio(3) === "3,00 €" || "formatearPrecio(3) → «3,00 €»."],
    ["1234,56 € (sin separador de miles)", () => m.formatearPrecio(1234.56) === "1234,56 €" || "formatearPrecio(1234.56) → «1234,56 €»."],
    ["Solo recibe un parámetro", () => (params.trim() !== "" && !params.includes(",")) || "Quita los parámetros que nadie usa: solo n."],
    ["Sin código para casos que nadie pide", () => !/Math\.(ceil|floor)|USD/.test(s) || "Quita el redondeo hacia arriba o abajo y las otras monedas."],
  ];
};
