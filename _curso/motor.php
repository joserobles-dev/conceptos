<?php
declare(strict_types=1);
function curso(string $base, array $cfg): void {
    if (isset($_GET['php'])) { curso_endpoint($base); exit; }
    $h = fn(string $s): string => htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
    $nav = '';
    foreach ($cfg['pasos'] as [$href, $txt]) {
        $nav .= '<a' . (basename($href) === 'index.php' ? ' class="ac"' : '') . ' href="' . $h($href) . '">' . $h($txt) . '</a>';
    }
    if (!empty($cfg['volver'])) { $nav .= '<a href="' . $h($cfg['volver'][0]) . '">← ' . $h($cfg['volver'][1]) . '</a>'; }
    $t = $h($cfg['titulo']); $c = $h($cfg['clave']); $v = $h(PHP_VERSION);
    echo <<<HTML
<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{$t} · paso a paso</title><link rel="stylesheet" href="../../_curso/estilos.css"></head>
<body data-clave="{$c}"><main>
<h1>{$t}, paso a paso</h1>
<nav class="pasos">{$nav}</nav>
<p class="sub">PHP {$v} · <span id="prog"></span></p>
<div id="app"></div>
<script type="module" src="../../_curso/nav.js"></script>
<script type="module" src="../../_curso/lab.js"></script>
</main></body></html>
HTML;
}
function curso_endpoint(string $base): void {
    header('Content-Type: application/json; charset=utf-8');
    set_time_limit(5);
    $res = []; $tmp = null;
    ob_start();
    try {
        $id = (string) ($_GET['t'] ?? '');
        if (!preg_match('/^[a-z0-9-]+$/', $id) || !is_file("$base/tests/$id.php")) { throw new RuntimeException('Prueba no encontrada.'); }
        if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
            $local = in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true);
            if (!$local || ($_SERVER['HTTP_X_LAB'] ?? '') !== '1') { http_response_code(403); throw new RuntimeException('Por seguridad, el código PHP solo se ejecuta desde tu propio ordenador (localhost). Descarga el curso y ábrelo con XAMPP en http://localhost/conceptos/ para probar ejercicios PHP.'); }
            $in = json_decode((string) file_get_contents('php://input'), true);
            $tmp = sys_get_temp_dir() . '/lab-alumno-' . uniqid() . '.php';
            file_put_contents($tmp, (string) ($in['codigo'] ?? ''));
            define('LAB_RETO', $tmp);
        }
        $tests = require "$base/tests/$id.php";
        foreach ($tests as $nombre => $fn) {
            try { $r = $fn(); $res[] = ['nombre' => $nombre, 'ok' => $r === true, 'detalle' => $r === true ? '' : (is_string($r) ? $r : 'Devolvió falso.')]; }
            catch (Throwable $e) { $res[] = ['nombre' => $nombre, 'ok' => false, 'detalle' => get_class($e) . ': ' . $e->getMessage()]; }
        }
    } catch (Throwable $e) { $res[] = ['nombre' => 'Ejecutar tu código PHP', 'ok' => false, 'detalle' => $e->getMessage()]; }
    ob_end_clean();
    if ($tmp) { @unlink($tmp); }
    echo json_encode(['version' => PHP_VERSION, 'res' => $res], JSON_UNESCAPED_UNICODE);
}
