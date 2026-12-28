// RETO JS · DRY (valor) — El IVA (21 %) está escrito a mano en tres funciones.
// Crea y exporta UNA constante IVA = 0.21 y haz que las tres funciones la usen.
export function conIva(base) { return base * 1.21; }
export function soloIva(base) { return base * 0.21; }
export function sinIva(total) { return total / 1.21; }
