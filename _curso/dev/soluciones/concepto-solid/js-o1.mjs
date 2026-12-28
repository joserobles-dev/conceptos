const reglas = new Map([
  ["vip", (n) => n * 0.8],
  ["socio", (n) => n * 0.9],
]);

export function registrarRegla(tipo, fn) {
  reglas.set(tipo, fn);
}

export function aplicar(tipo, importe) {
  const fn = reglas.get(tipo);
  return fn ? fn(importe) : importe;
}
