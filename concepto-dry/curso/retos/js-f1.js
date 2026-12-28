// RETO JS · DRY (fuente única) — Los máximos de los campos están escritos dos veces: en el navegador y en el servidor.
// Crea y exporta REGLAS = { email: { max: 120 }, nombre: { max: 50 } } y haz que las dos funciones la lean.
export function validarEnNavegador(campo, valor) { return campo === "email" ? valor.length <= 120 : valor.length <= 50; }
export function validarEnServidor(campo, valor) { return campo === "email" ? valor.length <= 120 : valor.length <= 50; }
