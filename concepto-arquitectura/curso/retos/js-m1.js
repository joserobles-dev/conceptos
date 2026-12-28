// RETO JS · Monolito modular — El módulo expone sus detalles internos y otros módulos podrían depender de ellos.
// crearPedidos() debe devolver SOLO la API pública { crear, total }:
//   crear(base) registra un pedido con IVA del 21 %; total() devuelve la suma de los pedidos con IVA.
// Los datos y la función del IVA deben quedar privados dentro del módulo.
export function crearPedidos() {
  const datos = [];
  const aplicarIva = (b) => b * 1.21;
  return {
    datos,
    aplicarIva,
    crear: (b) => datos.push(aplicarIva(b)),
    total: () => datos.reduce((a, p) => a + p, 0),
  };
}
