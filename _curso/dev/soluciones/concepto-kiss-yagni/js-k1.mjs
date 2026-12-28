export const ordenarPorPrecio = (productos) => [...productos].sort((a, b) => a.precio - b.precio);
