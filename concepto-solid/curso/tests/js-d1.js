export default (m) => {
  const repo = { listar: async () => [{ importe: 10 }, { importe: 5 }] };
  const sinRed = async (fn) => { const o = globalThis.fetch; globalThis.fetch = () => { throw new Error("Se ha llamado a fetch"); }; try { return await fn(); } finally { globalThis.fetch = o; } };
  return [
    ["Existe cargarFacturas()", () => typeof m.cargarFacturas === "function" || "Exporta cargarFacturas(repo)."],
    ["cargarFacturas usa el repositorio recibido", async () => (await sinRed(() => m.cargarFacturas(repo))).length === 2 || "Debe devolver lo que dé repo.listar(), sin llamar a fetch."],
    ["Existe totalFacturas()", () => typeof m.totalFacturas === "function" || "Exporta totalFacturas(repo)."],
    ["totalFacturas suma los importes", async () => (await sinRed(() => m.totalFacturas(repo))) === 15 || "10 + 5 = 15."],
    ["Sirve cualquier repositorio con listar()", async () => (await sinRed(() => m.totalFacturas({ listar: async () => [{ importe: 1 }] }))) === 1 || "Otro repositorio distinto también debe servir."],
  ];
};
