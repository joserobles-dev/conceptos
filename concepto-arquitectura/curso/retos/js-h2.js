// El caso de uso está atado al reloj real (new Date().getHours()).
// Crea crearDescuentoHora(reloj) -> (importe) => importe * (reloj.hora() < 16 ? 0.85 : 1)
// donde reloj es un puerto con el método hora().

export function descuentoAhora(importe) {
  return new Date().getHours() < 16 ? importe * 0.85 : importe;
}
