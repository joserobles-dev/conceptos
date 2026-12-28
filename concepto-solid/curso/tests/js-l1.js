export default (m) => {
  const mem = new Map();
  const falso = { leer: (k) => mem.get(k) ?? null, guardar: (k, v) => { mem.set(k, v); } };
  const a = () => m.crearAlmacen();
  return [
    ["Existe crearAlmacen()", () => typeof m.crearAlmacen === "function" || "Exporta crearAlmacen()."],
    ["leer() de una clave inexistente da null", () => a().leer("nada") === null || "Debe devolver null, no undefined."],
    ["guardar() y leer() funcionan", () => { const x = a(); x.guardar("k", "v"); return x.leer("k") === "v" || "Lo guardado debe poder leerse."; }],
    ["guardar() acepta valores largos", () => { const x = a(); x.guardar("k", "un valor bastante largo"); return x.leer("k") === "un valor bastante largo" || "No debe limitar el tamaño."; }],
    ["Existe guardarPerfil()", () => typeof m.guardarPerfil === "function" || "Exporta guardarPerfil(almacen, nombre)."],
    ["guardarPerfil funciona con cualquier almacén", () => m.guardarPerfil(falso, "ana") === "ok" || "Con un almacén falso debe devolver «ok»."],
    ["guardarPerfil funciona con el tuyo", () => m.guardarPerfil(a(), "luis") === "ok" || "Con crearAlmacen() también."],
  ];
};
