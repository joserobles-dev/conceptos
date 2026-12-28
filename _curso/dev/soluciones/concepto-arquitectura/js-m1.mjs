export function crearPedidos() {
  const datos = [];
  const aplicarIva = (b) => b * 1.21;
  const crear = (b) => datos.push(aplicarIva(b));
  const total = () => datos.reduce((a, p) => a + p, 0);
  return { crear, total };
}
