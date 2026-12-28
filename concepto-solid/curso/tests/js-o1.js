export default (m) => {
  const f = (n) => typeof m[n] === "function" || "Exporta la función " + n + ".";
  const c = (a, b) => Math.abs(a - b) < 0.001;
  return [
    ["Existe registrarRegla()", () => f("registrarRegla")],
    ["Existe aplicar()", () => f("aplicar")],
    ["«vip» quita el 20 %", () => c(m.aplicar("vip", 100), 80) || "vip: 100 → 80."],
    ["«socio» quita el 10 %", () => c(m.aplicar("socio", 100), 90) || "socio: 100 → 90."],
    ["Un tipo desconocido no cambia el importe", () => c(m.aplicar("otro", 100), 100) || "Sin regla: el importe queda igual."],
    ["Una regla nueva se añade sin tocar aplicar()", () => { m.registrarRegla("estudiante", (n) => n * 0.7); return c(m.aplicar("estudiante", 100), 70) || "Tras registrarRegla, aplicar debe usarla."; }],
    ["Las reglas viejas siguen funcionando", () => { m.registrarRegla("estudiante", (n) => n * 0.7); return c(m.aplicar("vip", 50), 40) || "Registrar una regla no debe romper las anteriores."; }],
  ];
};
