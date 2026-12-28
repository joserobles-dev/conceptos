// RETO JS · O — descuento() se edita cada vez que nace un descuento nuevo. Hazla «abierta».
// Exporta: registrarRegla(tipo, fn) y aplicar(tipo, importe).
// Con «vip» (20 % menos) y «socio» (10 % menos) ya registradas. Un tipo desconocido no cambia el importe.
export function descuento(tipo, importe) {
  if (tipo === "vip") return importe * 0.8;
  if (tipo === "socio") return importe * 0.9;
  return importe;
}
