import json
import os
import subprocess
import sys
import re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SOLS = os.path.join(os.path.dirname(__file__), "soluciones")
CONCEPTS = (
    [sys.argv[1]]
    if len(sys.argv) > 1
    else [
        "concepto-solid",
        "concepto-dry",
        "concepto-kiss-yagni",
        "conceto-patrones",
        "concepto-arquitectura",
    ]
)

PHP_RUNNER = r"""
$ruta = $argv[1];
$test = $argv[2];
define('LAB_RETO', $ruta);
$tests = require $test;
$out = [];
foreach ($tests as $nombre => $fn) {
    try {
        $r = $fn();
        $out[] = ['nombre' => $nombre, 'ok' => ($r === true), 'detalle' => ($r === true ? '' : (string)$r)];
    } catch (Throwable $e) {
        $out[] = ['nombre' => $nombre, 'ok' => false, 'detalle' => $e->getMessage()];
    }
}
echo json_encode($out, JSON_UNESCAPED_UNICODE);
"""

def run_php_suite(code_path: str, test_path: str):
    proc = subprocess.run(
        ["php", "-r", PHP_RUNNER, code_path, test_path],
        capture_output=True,
        text=True,
        encoding="utf-8",
    )
    if proc.returncode != 0:
        return [{"nombre": "PHP CLI", "ok": False, "detalle": proc.stderr.strip() or proc.stdout.strip()}]
    try:
        idx = proc.stdout.find("[")
        return json.loads(proc.stdout[idx:] if idx != -1 else proc.stdout)
    except Exception as e:
        return [{"nombre": "JSON", "ok": False, "detalle": f"{e}: {proc.stdout}"}]

def main():
    errores = 0
    for c in CONCEPTS:
        ej_path = os.path.join(ROOT, c, "curso", "ejercicios.js")
        raw = open(ej_path, encoding="utf-8").read()
        for m in re.finditer(r'\{id:"([^"]+)"[^}]*?run:"php"[^}]*?archivo:"([^"]+)"[^}]*?test:"([^"]+)"', raw):
            ex_id, archivo, test_name = m.group(1), m.group(2), m.group(3)
            reto_path = os.path.join(ROOT, c, "curso", archivo)
            test_path = os.path.join(ROOT, c, "curso", "tests", test_name + ".php")
            sol_path = os.path.join(SOLS, c, test_name + ".php")

            starter_res = run_php_suite(reto_path, test_path)
            if all(r["ok"] for r in starter_res):
                print(f"✗ {c}/{ex_id}: el reto inicial ya pasa todos los tests")
                errores += 1

            if not os.path.exists(sol_path):
                print(f"✗ {c}/{ex_id}: falta solución de referencia {os.path.relpath(sol_path, ROOT)}")
                errores += 1
                continue

            sol_res = run_php_suite(sol_path, test_path)
            failed = [r for r in sol_res if not r["ok"]]
            if failed:
                print(f"✗ {c}/{ex_id}: fallaron {len(failed)} tests en solución:")
                for f in failed:
                    print(f"   - {f['nombre']}: {f['detalle']}")
                errores += 1
            else:
                print(f"✓ {c}/{ex_id} ({len(sol_res)} tests OK)")

    print(f"\nResumen PHP: {errores} errores.")
    sys.exit(1 if errores > 0 else 0)

if __name__ == "__main__":
    main()
