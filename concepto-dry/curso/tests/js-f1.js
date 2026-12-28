export default (m, { src }) => {
  const s = (src || "").replace(/\/\/.*|\/\*[\s\S]*?\*\//g, "");
  const R = m.REGLAS;
  const lim = (fn) => fn("email", "a".repeat(120)) === true && fn("email", "a".repeat(121)) === false && fn("nombre", "a".repeat(50)) === true && fn("nombre", "a".repeat(51)) === false;
  return [
    ["Exporta REGLAS", () => Boolean(R && R.email && R.nombre) || "Exporta REGLAS = { email: { max: 120 }, nombre: { max: 50 } }."],
    ["REGLAS tiene los máximos correctos", () => (R?.email?.max === 120 && R?.nombre?.max === 50) || "email: 120 y nombre: 50."],
    ["validarEnNavegador respeta los máximos", () => lim(m.validarEnNavegador) || "Debe aceptar hasta el máximo y rechazar uno más."],
    ["validarEnServidor respeta los máximos", () => lim(m.validarEnServidor) || "Debe aceptar hasta el máximo y rechazar uno más."],
    ["Si cambia REGLAS, las dos cambian", () => { const o = R.email.max; R.email.max = 10; const ok = m.validarEnNavegador("email", "a".repeat(10)) === true && m.validarEnNavegador("email", "a".repeat(11)) === false && m.validarEnServidor("email", "a".repeat(11)) === false; R.email.max = o; return ok || "Las dos funciones deben leer REGLAS, no números escritos a mano."; }],
    ["Los máximos están escritos una sola vez", () => ((s.match(/\b120\b/g) || []).length === 1 && (s.match(/\b50\b/g) || []).length === 1) || "120 y 50 deben aparecer una sola vez (en REGLAS)."],
  ];
};
