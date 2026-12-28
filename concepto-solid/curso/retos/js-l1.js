// RETO JS · L — Este almacén no puede sustituir a otro: a veces devuelve undefined y lanza un error con valores largos.
// Corrige crearAlmacen() para cumplir la promesa de todo almacén:
//   leer(clave) → texto o null (nunca undefined) · guardar(clave, valor) → guarda y no lanza errores.
// Exporta además guardarPerfil(almacen, nombre): guarda "perfil:" + nombre con el valor "ok" y devuelve lo que lea de vuelta.
// Debe funcionar con CUALQUIER almacén que cumpla la promesa, no solo con el tuyo.
const datos = new Map();
export function crearAlmacen() {
  return {
    leer: (k) => datos.get(k),
    guardar: (k, v) => { if (v.length > 10) throw new Error("Muy largo"); datos.set(k, v); },
  };
}
