import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "../..");
const SOLS = path.join(__dirname, "soluciones");
const CONCEPTS = process.argv[2]
  ? [process.argv[2]]
  : [
      "concepto-solid",
      "concepto-dry",
      "concepto-kiss-yagni",
      "conceto-patrones",
      "concepto-arquitectura",
    ];

let errores = 0;

function loadEjercicios(c) {
  const ejPath = path.join(ROOT, c, "curso", "ejercicios.js");
  const clean = fs.readFileSync(ejPath, "utf8").replace(/\bexport\s+/g, "");
  return vm.runInNewContext(clean + "\n;EJ;", {});
}

async function runSuite(testPath, codePath) {
  const src = fs.readFileSync(codePath, "utf8");
  const modUrl = pathToFileURL(codePath).href + "?t=" + Date.now();
  const m = await import(modUrl);
  const testMod = (await import(pathToFileURL(testPath).href)).default;
  const dom = () => ({ innerHTML: "", textContent: "", append() {}, querySelector: () => null });
  const tests = testMod(m, { dom, src });
  const results = [];
  for (const [nombre, fn] of tests) {
    try {
      const r = await fn();
      results.push({ nombre, ok: r === true, detalle: r === true ? "" : String(r) });
    } catch (e) {
      results.push({ nombre, ok: false, detalle: e.message });
    }
  }
  return results;
}

for (const c of CONCEPTS) {
  const ej = loadEjercicios(c).filter((e) => e.tipo === "codigo" && e.run === "js");
  for (const ex of ej) {
    const testPath = path.join(ROOT, c, "curso", "tests", ex.test + ".js");
    const retoPath = path.join(ROOT, c, "curso", ex.archivo);
    const solPath = path.join(SOLS, c, ex.test + ".mjs");

    // 1. Starter reto must fail at least one test
    try {
      const starterRes = await runSuite(testPath, retoPath);
      if (starterRes.every((r) => r.ok)) {
        console.error(`✗ ${c}/${ex.id}: el reto inicial ya pasa todos los tests`);
        errores++;
      }
    } catch {
      // Syntax/import error in starter is also a valid initial failure
    }

    // 2. Reference solution must exist and pass all tests
    if (!fs.existsSync(solPath)) {
      console.error(`✗ ${c}/${ex.id}: falta solución de referencia ${path.relative(ROOT, solPath)}`);
      errores++;
      continue;
    }

    const solRes = await runSuite(testPath, solPath);
    const failed = solRes.filter((r) => !r.ok);
    if (failed.length > 0) {
      console.error(`✗ ${c}/${ex.id}: fallaron ${failed.length} tests en solución:`);
      failed.forEach((f) => console.error(`   - ${f.nombre}: ${f.detalle}`));
      errores++;
    } else {
      console.log(`✓ ${c}/${ex.id} (${solRes.length} tests OK)`);
    }
  }
}

console.log(`\nResumen JS: ${errores} errores.`);
process.exit(errores > 0 ? 1 : 0);
