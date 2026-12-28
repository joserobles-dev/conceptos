// RETO JS · Decorator — Añade reintentos a una función SIN tocarla.
// conReintentos(fn, veces) → una función nueva que llama a fn con los mismos argumentos y, si lanza un error, lo reintenta
// hasta un total de `veces` intentos. Si todos fallan, lanza el último error. Si funciona, devuelve su resultado.
export function conReintentos(fn, veces) {
  return fn;
}
