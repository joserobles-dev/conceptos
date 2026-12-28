// RETO JS · D — cargarFacturas() llama a fetch con una URL fija: no se puede probar sin red.
// Haz que reciba un repositorio: cargarFacturas(repo) devuelve lo que dé repo.listar() (que es asíncrono).
// Exporta también totalFacturas(repo): la suma de los «importe» de esas facturas.
export async function cargarFacturas() {
  const res = await fetch("https://mi-api.es/facturas");
  return res.json();
}
