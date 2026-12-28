const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "../..");
const CONCEPTS = [
  "concepto-solid",
  "concepto-dry",
  "concepto-kiss-yagni",
  "conceto-patrones",
  "concepto-arquitectura",
];

let errores = 0;
let avisos = 0;

function err(msg) {
  console.error("✗ ERROR:", msg);
  errores++;
}
function warn(msg) {
  console.warn("! AVISO:", msg);
  avisos++;
}
function ok(msg) {
  console.log("✓", msg);
}

function checkConcept(c) {
  const base = path.join(ROOT, c, "curso");
  if (!fs.existsSync(base)) return err(`Falta carpeta ${c}/curso`);

  // 1. restaurante.html + restaurante-datos.js
  const restHtmlPath = path.join(base, "restaurante.html");
  const restDataPath = path.join(base, "restaurante-datos.js");
  if (!fs.existsSync(restHtmlPath)) err(`${c}: falta restaurante.html`);
  if (!fs.existsSync(restDataPath)) {
    err(`${c}: falta restaurante-datos.js`);
  } else {
    try {
      const ctx = { window: {} };
      const code = fs.readFileSync(restDataPath, "utf8");
      const L = vm.runInNewContext(code + "\n;L;", ctx);
      const J = ctx.window.JUEGO;
      if (!J || !J.clave || !J.titulo || !J.fin) err(`${c}/restaurante-datos.js: window.JUEGO incompleto`);
      if (!Array.isArray(L) || L.length === 0) err(`${c}/restaurante-datos.js: L vacío`);
      else {
        L.forEach((nv, idx) => {
          for (const k of ["l", "tit", "tipo", "reto", "carta", "pista", "cod", "exp"]) {
            if (nv[k] === undefined) err(`${c}/restaurante-datos.js nivel ${idx + 1}: falta '${k}'`);
          }
          if (nv.tipo === "reparte") {
            if (!Array.isArray(nv.tareas) || !Array.isArray(nv.puestos)) err(`${c}/restaurante-datos.js nivel ${idx + 1}: reparte sin tareas/puestos`);
          } else if (nv.tipo === "elige") {
            if (!Array.isArray(nv.opts) || !nv.opts.some((o) => o.ok)) err(`${c}/restaurante-datos.js nivel ${idx + 1}: elige sin opts o sin ok`);
          } else {
            err(`${c}/restaurante-datos.js nivel ${idx + 1}: tipo desconocido '${nv.tipo}'`);
          }
        });
      }
    } catch (e) {
      err(`${c}/restaurante-datos.js: ${e.message}`);
    }
  }

  // 2. galeria.html + galeria/*.js
  const galHtmlPath = path.join(base, "galeria.html");
  if (!fs.existsSync(galHtmlPath)) {
    err(`${c}: falta galeria.html`);
  } else {
    const galHtml = fs.readFileSync(galHtmlPath, "utf8");
    const scripts = [...galHtml.matchAll(/<script\s+src="([^"]+)"/g)].map((m) => m[1]);
    const ctx = {};
    ctx.window = ctx;
    ctx.CASOS = [];
    let totalRows = 0;
    const ids = new Set();

    for (const s of scripts) {
      if (s.includes("_curso/")) {
        const motorPath = path.resolve(base, s);
        if (!fs.existsSync(motorPath)) err(`${c}/galeria.html: no existe ${s}`);
        continue;
      }
      const sp = path.resolve(base, s);
      if (!fs.existsSync(sp)) {
        err(`${c}/galeria.html: no existe script ${s}`);
        continue;
      }
      try {
        vm.runInNewContext(fs.readFileSync(sp, "utf8"), ctx);
      } catch (e) {
        err(`${c}/${s}: ${e.message}`);
      }
    }

    const GAL = ctx.window.GAL;
    const CASOS = ctx.window.CASOS || [];
    if (!GAL || !GAL.clave || !Array.isArray(GAL.letras) || !Array.isArray(GAL.niveles)) {
      err(`${c}/galeria/config.js: GAL incompleto`);
    } else {
      const letrasValidas = new Set(GAL.letras.map((x) => x[0]));
      const nivelesValidos = new Set(GAL.niveles.map((x) => x[0]));
      CASOS.forEach((caso) => {
        totalRows++;
        if (ids.has(caso.id)) err(`${c}/galeria: id duplicado '${caso.id}'`);
        ids.add(caso.id);
        if (!nivelesValidos.has(caso.nivel)) err(`${c}/galeria ${caso.id}: nivel inválido '${caso.nivel}'`);
        if (!letrasValidas.has(caso.l)) err(`${c}/galeria ${caso.id}: letra inválida '${caso.l}'`);
        if (!caso.t || !caso.esc || !caso.ok || !Array.isArray(caso.m) || caso.m.length !== 2 || !caso.m[0] || !caso.m[1]) {
          err(`${c}/galeria ${caso.id}: faltan campos obligatorios (t, esc, ok, m[0..1])`);
        }
        if (caso.l === "N") {
          if (caso.pz !== "") err(`${c}/galeria ${caso.id}: caso 'N' debe llevar piezas ""`);
          if (!caso.cod) err(`${c}/galeria ${caso.id}: caso 'N' sin lección en última columna`);
        } else {
          if (!caso.pz) err(`${c}/galeria ${caso.id}: falta columna piezas`);
        }
      });
    }
    if (totalRows === 0) err(`${c}/galeria: 0 casos cargados`);
  }

  // 3. index.php + ejercicios.js
  const idxPath = path.join(base, "index.php");
  const ejPath = path.join(base, "ejercicios.js");
  if (!fs.existsSync(idxPath)) err(`${c}: falta index.php`);
  if (!fs.existsSync(ejPath)) {
    err(`${c}: falta ejercicios.js`);
  } else {
    const raw = fs.readFileSync(ejPath, "utf8");
    if (/`[^`]*\$\{/.test(raw)) {
      err(`${c}/ejercicios.js: contiene '\${' dentro de backticks`);
    }
    try {
      const ctx = {};
      const clean = raw.replace(/\bexport\s+/g, "");
      const res = vm.runInNewContext(clean + "\n;({NIVELES, MODULO, EJ});", ctx);
      const { NIVELES, MODULO, EJ } = res;
      if (!Array.isArray(NIVELES) || !MODULO || !Array.isArray(MODULO.grupos) || !Array.isArray(EJ)) {
        err(`${c}/ejercicios.js: faltan NIVELES, MODULO o EJ`);
      } else {
        const gruposValidos = new Set(MODULO.grupos.map((g) => g.id));
        const nivelesValidos = new Set(NIVELES.map((n) => n.id));
        const ejIds = new Set();

        for (const ex of EJ) {
          if (!ex.id) err(`${c}/ejercicios.js: ejercicio sin id`);
          if (ejIds.has(ex.id)) err(`${c}/ejercicios.js: id duplicado '${ex.id}'`);
          ejIds.add(ex.id);
          if (!gruposValidos.has(ex.grupo)) err(`${c}/ejercicios.js ${ex.id}: grupo '${ex.grupo}' no declarado`);
          if (!nivelesValidos.has(ex.nivel)) err(`${c}/ejercicios.js ${ex.id}: nivel '${ex.nivel}' no declarado`);
          if (!Array.isArray(ex.pistas) || ex.pistas.length === 0) err(`${c}/ejercicios.js ${ex.id}: sin pistas`);

          if (ex.tipo === "clasifica") {
            const et = new Set(ex.etiquetas || []);
            (ex.lineas || []).forEach(([txt, tag], i) => {
              if (!et.has(tag)) err(`${c}/ejercicios.js ${ex.id} línea ${i + 1}: etiqueta '${tag}' no declarada`);
            });
          } else if (ex.tipo === "huecos") {
            const nBlank = (ex.codigo.match(/___/g) || []).length;
            if (nBlank !== (ex.huecos || []).length) {
              err(`${c}/ejercicios.js ${ex.id}: ${nBlank} '___' pero ${(ex.huecos || []).length} huecos`);
            }
            (ex.huecos || []).forEach((h, i) => {
              if (!Array.isArray(h.o) || h.c < 0 || h.c >= h.o.length) {
                err(`${c}/ejercicios.js ${ex.id} hueco ${i + 1}: índice c=${h.c} fuera de rango`);
              }
            });
          } else if (ex.tipo === "codigo") {
            if (!ex.archivo || !fs.existsSync(path.join(base, ex.archivo))) {
              err(`${c}/ejercicios.js ${ex.id}: falta archivo '${ex.archivo}'`);
            }
            if (ex.run === "js" && !fs.existsSync(path.join(base, "tests", ex.test + ".js"))) {
              err(`${c}/ejercicios.js ${ex.id}: falta tests/${ex.test}.js`);
            }
            if (ex.run === "php" && !fs.existsSync(path.join(base, "tests", ex.test + ".php"))) {
              err(`${c}/ejercicios.js ${ex.id}: falta tests/${ex.test}.php`);
            }
            if (ex.run === "css" && !ex.spec) {
              err(`${c}/ejercicios.js ${ex.id}: falta spec para CSS`);
            }
          } else {
            err(`${c}/ejercicios.js ${ex.id}: tipo desconocido '${ex.tipo}'`);
          }
        }
      }
    } catch (e) {
      err(`${c}/ejercicios.js: ${e.message}`);
    }
  }
  ok(`${c} verificado`);
}

for (const c of CONCEPTS) checkConcept(c);
if (!fs.existsSync(path.join(ROOT, "curso.html"))) warn("Falta curso.html en la raíz");
console.log(`\nResumen: ${errores} errores, ${avisos} avisos.`);
process.exit(errores > 0 ? 1 : 0);
