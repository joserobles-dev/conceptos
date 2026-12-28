export const precioConDescuento = (producto, cliente) => (cliente.vip ? producto.precio * 0.8 : producto.precio);
export const crearPrecioFinal = (repo) => (id, cliente) => precioConDescuento(repo.buscar(id), cliente);
