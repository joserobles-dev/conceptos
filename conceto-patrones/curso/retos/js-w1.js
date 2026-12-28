// RETO JS · Idempotency-Key — Si el cliente repite la petición, se cobra dos veces.
// crearCobros(cobrar) → una función pagar(clave, importe) que llama a cobrar(importe) UNA sola vez por clave y,
// si se repite la clave, devuelve el resultado anterior sin volver a cobrar. Claves distintas cobran por separado.
export function crearCobros(cobrar) {
  return (clave, importe) => cobrar(importe);
}
