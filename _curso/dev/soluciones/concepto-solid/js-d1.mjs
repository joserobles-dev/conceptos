export async function cargarFacturas(repo) {
  return repo.listar();
}

export async function totalFacturas(repo) {
  const lista = await cargarFacturas(repo);
  return lista.reduce((a, f) => a + f.importe, 0);
}
