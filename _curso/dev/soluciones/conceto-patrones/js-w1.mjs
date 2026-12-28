export const crearCobros = (cobrar) => {
  const vistas = new Map();
  return (clave, importe) => {
    if (vistas.has(clave)) return vistas.get(clave);
    const r = cobrar(importe);
    vistas.set(clave, r);
    return r;
  };
};
