// RETO JS · KISS — Ordenar a mano con dos bucles es complicado. Usa lo que ya trae JavaScript.
// ordenarPorPrecio(productos) → copia ordenada de menor a mayor precio, sin modificar el original y sin bucles manuales.
export function ordenarPorPrecio(productos) {
  const r = productos.slice();
  for (let i = 0; i < r.length; i++) {
    for (let j = 0; j < r.length - 1 - i; j++) {
      if (r[j].precio > r[j + 1].precio) { const t = r[j]; r[j] = r[j + 1]; r[j + 1] = t; }
    }
  }
  return r;
}
