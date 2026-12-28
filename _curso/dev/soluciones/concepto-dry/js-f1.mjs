export const REGLAS = { email: { max: 120 }, nombre: { max: 50 } };
const ok = (campo, valor) => valor.length <= REGLAS[campo].max;
export const validarEnNavegador = ok;
export const validarEnServidor = ok;
