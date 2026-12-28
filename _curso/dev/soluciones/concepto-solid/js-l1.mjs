export function crearAlmacen() {
  const d = new Map();
  return {
    leer: (k) => (d.has(k) ? d.get(k) : null),
    guardar: (k, v) => {
      d.set(k, v);
    },
  };
}

export function guardarPerfil(almacen, nombre) {
  almacen.guardar("perfil", nombre);
  return almacen.leer("perfil") === nombre ? "ok" : "error";
}
