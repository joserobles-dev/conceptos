export function crearDescuentoHora(reloj) {
  return (importe) => (reloj.hora() < 16 ? importe * 0.85 : importe);
}
