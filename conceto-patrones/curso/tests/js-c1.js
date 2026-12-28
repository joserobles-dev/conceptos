export default (m) => {
  const contar = (falla) => { const e = { n: 0 }; e.fn = (...a) => { e.n++; if (e.n <= falla) throw new Error("x" + e.n); return "ok:" + a.join(","); }; return e; };
  return [
    ["Existe conReintentos()", () => typeof m.conReintentos === "function" || "Exporta conReintentos(fn, veces)."],
    ["Devuelve una función nueva", () => { const f = () => 1; const g = m.conReintentos(f, 3); return (typeof g === "function" && g !== f) || "Debe devolver una función distinta de la original."; }],
    ["Pasa los argumentos y devuelve el resultado", () => m.conReintentos((a, b) => a + b, 3)(2, 3) === 5 || "conReintentos(suma, 3)(2, 3) debe dar 5."],
    ["Reintenta hasta tener éxito", () => { const e = contar(2); return (m.conReintentos(e.fn, 3)("a") === "ok:a" && e.n === 3) || "Con 2 fallos y 3 intentos, debe llegar a «ok» en el tercero."; }],
    ["No reintenta si funciona a la primera", () => { const e = contar(0); m.conReintentos(e.fn, 3)(); return e.n === 1 || "Si funciona, debe llamarse una sola vez."; }],
    ["Se rinde tras todos los intentos y lanza el error", () => { const e = contar(99); try { m.conReintentos(e.fn, 3)(); return "Debe lanzar el error al agotar los intentos."; } catch (x) { return (e.n === 3 && x.message === "x3") || "Debe intentarlo 3 veces y lanzar el último error (x3)."; } }],
  ];
};
