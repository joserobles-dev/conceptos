// RETO JS · Onion — precioFinal mezcla la regla de negocio con el acceso a datos.
// Separa: precioConDescuento(producto, cliente) → regla pura del dominio (si cliente.vip, 20 % menos; si no, el precio), sin datos externos.
//         crearPrecioFinal(repo) → (id, cliente) => precio final, usando repo.buscar(id) y la regla del dominio.
const db = { buscar: (id) => ({ id, precio: 100 }) };
export function precioFinal(id, cliente) {
  const p = db.buscar(id);
  return cliente.vip ? p.precio * 0.8 : p.precio;
}
