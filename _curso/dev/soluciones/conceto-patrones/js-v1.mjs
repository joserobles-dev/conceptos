export const crearEmisor = () => {
  const l = new Set();
  return {
    suscribir: (f) => l.add(f),
    desuscribir: (f) => l.delete(f),
    emitir: (d) => l.forEach((f) => f(d)),
  };
};
