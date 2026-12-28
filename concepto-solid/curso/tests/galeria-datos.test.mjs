// Pruebas de los datos y la sintaxis de galeria.html (no es una prueba del laboratorio).
// Uso: node concepto-solid/curso/tests/galeria-datos.test.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const html = fs.readFileSync(path.join(dir, '..', 'galeria.html'), 'utf8');
const errores = [];
const ok = (cond, msg) => { if (!cond) errores.push(msg); };

// 1. Extraer y parsear los datos incrustados.
const mDatos = html.match(/<script id="datos-galeria" type="application\/json">([\s\S]*?)<\/script>/);
ok(Boolean(mDatos), 'No se encuentra el bloque <script id="datos-galeria" type="application/json">');
let casos = [];
if (mDatos) {
  try { casos = JSON.parse(mDatos[1]); }
  catch (e) { errores.push('JSON de datos inválido: ' + e.message); }
}

// 2. Sintaxis del script de la aplicación.
const scripts = [...html.matchAll(/<script(?![^>]*type="application\/json")[^>]*>([\s\S]*?)<\/script>/g)];
ok(scripts.length === 1, `Se esperaba 1 script de aplicación, hay ${scripts.length}`);
for (const s of scripts) {
  try { new Function(s[1]); }
  catch (e) { errores.push('Error de sintaxis en el script de la galería: ' + e.message); }
}

// 3. Mecánica: opción «Ninguno: así está bien» presente en el script.
ok(html.includes('Ninguno: así está bien'), 'Falta el texto «Ninguno: así está bien»');
ok(!/\bPOOL\b/.test(html), 'No debe quedar el pool global de señuelos');

// 4. Reglas del conjunto de datos.
const LETRAS = ['S', 'O', 'L', 'I', 'D'];
const presentes = LETRAS.filter(L => casos.some(c => c.letra === L));
ok(casos.length > 0, 'No hay casos');
ok(casos.length === presentes.length * 20, `Se esperaban ${presentes.length * 20} casos (20 por letra), hay ${casos.length}`);
ok(new Set(casos.map(c => c.id)).size === casos.length, 'Hay ids repetidos');
ok(new Set(casos.map(c => c.titulo)).size === casos.length, 'Hay títulos repetidos');
ok(new Set(casos.map(c => c.escena)).size === casos.length, 'Hay escenas repetidas');
ok(new Set(casos.map(c => c.arreglo)).size === casos.length, 'Hay arreglos/respuestas correctas repetidos');

const camposTexto = ['id', 'letra', 'emoji', 'titulo', 'escena', 'pista', 'arreglo', 'codigo', 'porque'];
for (const c of casos) {
  for (const k of camposTexto) {
    ok(typeof c[k] === 'string' && c[k].trim().length > 0, `${c.id}: campo ${k} vacío o inválido`);
  }
  ok(typeof c.bien === 'boolean', `${c.id}: bien debe ser booleano`);
  ok(LETRAS.includes(c.letra), `${c.id}: letra inválida (${c.letra})`);
  ok([1, 2, 3, 4, 5].includes(c.ronda), `${c.id}: ronda inválida (${c.ronda})`);
  ok(Array.isArray(c.senuelos) && c.senuelos.length === 2, `${c.id}: debe tener exactamente 2 señuelos`);
  ok(Array.isArray(c.piezas) && c.piezas.length >= 2 && c.piezas.length <= 5, `${c.id}: piezas debe tener entre 2 y 5`);
  if (Array.isArray(c.senuelos)) {
    const ops = [c.arreglo, ...c.senuelos];
    ok(ops.every(x => typeof x === 'string' && x.trim().length > 0), `${c.id}: opción de arreglo vacía`);
    ok(new Set(ops).size === 3, `${c.id}: las 3 opciones del paso 2 deben ser distintas`);
  }
  if (Array.isArray(c.piezas)) {
    ok(new Set(c.piezas).size === c.piezas.length, `${c.id}: piezas repetidas`);
    ok(c.piezas.every(x => typeof x === 'string' && x.trim().length > 0), `${c.id}: pieza vacía`);
  }
}

for (const L of LETRAS) {
  const lista = casos.filter(c => c.letra === L);
  if (!lista.length) continue;
  ok(lista.length === 20, `${L}: se esperaban 20 casos, hay ${lista.length}`);
  const bien = lista.filter(c => c.bien).length;
  ok(bien === 5, `${L}: se esperaban 5 casos «Ninguno», hay ${bien}`);
  ok(lista.filter(c => !c.bien).length === 15, `${L}: se esperaban 15 casos que rompen, hay ${lista.filter(c => !c.bien).length}`);
  for (let r = 1; r <= 5; r++) {
    const enRonda = lista.filter(c => c.ronda === r);
    ok(enRonda.length === 4, `${L} ronda ${r}: se esperaban 4 casos, hay ${enRonda.length}`);
    ok(enRonda.filter(c => c.bien).length === 1, `${L} ronda ${r}: debe haber 1 caso «Ninguno»`);
    ok(enRonda.filter(c => !c.bien).length === 3, `${L} ronda ${r}: debe haber 3 casos que rompen`);
  }
  // Progresión: cada ronda ocupa una franja consecutiva de 4 casos en el orden del array.
  const posRondas = lista.map(c => c.ronda);
  for (let r = 2; r <= 5; r++) {
    ok(posRondas.lastIndexOf(r) > posRondas.indexOf(r - 1), `${L}: la ronda ${r} debe ir después de la ${r - 1}`);
  }
}

for (let r = 1; r <= 5; r++) {
  const enRonda = casos.filter(c => c.ronda === r);
  ok(enRonda.length === presentes.length * 4, `Ronda ${r}: se esperaban ${presentes.length * 4} casos, hay ${enRonda.length}`);
  for (const L of presentes) {
    ok(enRonda.filter(c => c.letra === L).length === 4, `Ronda ${r}: faltan casos de ${L}`);
  }
}

// 5. Orden de opciones: comprobar que el hash determinista reparte la respuesta correcta.
const rotar = id => { let x = 0; for (const ch of id) x = (x * 31 + ch.charCodeAt(0)) >>> 0; return x % 3; };
const posCorrecta = new Set(casos.map(c => (3 - rotar(c.id)) % 3));
ok(posCorrecta.size === 3, 'La respuesta correcta del paso 2 debería aparecer en las 3 posiciones');

if (errores.length) {
  console.error(`✗ ${errores.length} fallo(s):`);
  for (const e of errores) console.error('  - ' + e);
  process.exit(1);
}
console.log(`✓ ${casos.length} casos válidos (${presentes.join(', ')}): ${presentes.length * 20} esperados, ${casos.filter(c => c.bien).length} «Ninguno», 5 rondas, opciones y sintaxis OK.`);
