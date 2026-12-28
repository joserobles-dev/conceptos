export const conReintentos = (fn, veces) => (...a) => {
  let e;
  for (let i = 0; i < veces; i++) {
    try {
      return fn(...a);
    } catch (x) {
      e = x;
    }
  }
  throw e;
};
