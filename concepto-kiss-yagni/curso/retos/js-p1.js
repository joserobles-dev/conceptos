// RETO JS · Plataforma — leerParametros(url) trocea a mano el texto. El navegador ya sabe leer una URL.
// leerParametros("https://x.es/?a=1&b=dos") → { a: "1", b: "dos" }. Usa URL y URLSearchParams, sin trocear texto.
export function leerParametros(url) {
  const out = {};
  const q = url.split("?")[1] || "";
  for (const par of q.split("&")) {
    if (!par) continue;
    const [k, v] = par.split("=");
    out[decodeURIComponent(k)] = decodeURIComponent(v || "");
  }
  return out;
}
