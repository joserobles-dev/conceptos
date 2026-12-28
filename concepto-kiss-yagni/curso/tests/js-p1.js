export default (m, { src }) => {
  const s = (src || "").replace(/\/\/.*|\/\*[\s\S]*?\*\//g, "");
  const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  return [
    ["Existe leerParametros()", () => typeof m.leerParametros === "function" || "Exporta leerParametros(url)."],
    ["Lee parámetros sencillos", () => eq(m.leerParametros("https://x.es/?a=1&b=dos"), { a: "1", b: "dos" }) || "Esperaba { a: «1», b: «dos» }."],
    ["Sin parámetros devuelve {}", () => eq(m.leerParametros("https://x.es/"), {}) || "Sin parámetros: {}."],
    ["«%20» y «+» son espacios", () => eq(m.leerParametros("https://x.es/?n=a%20b&m=a+b"), { n: "a b", m: "a b" }) || "Los dos formatos de espacio deben leerse como espacio."],
    ["Usa URL o URLSearchParams", () => /URLSearchParams|new URL/.test(s) || "Usa lo que ya trae el navegador: URL y URLSearchParams."],
    ["No trocea texto a mano", () => !/\.split\(/.test(s) || "Sin split(): la plataforma ya sabe leer una URL."],
  ];
};
