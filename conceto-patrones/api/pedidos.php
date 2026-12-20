<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function responder(int $estado, array $carga): never {
    http_response_code($estado);
    echo json_encode($carga, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    responder(405, ['ok' => false, 'detalle' => 'Usa POST con cabecera Idempotency-Key.']);
}

$clave = trim((string) ($_SERVER['HTTP_IDEMPOTENCY_KEY'] ?? ''));
if ($clave === '' || strlen($clave) > 100) {
    responder(400, ['ok' => false, 'detalle' => 'Falta una cabecera Idempotency-Key válida.']);
}

$datos = json_decode((string) file_get_contents('php://input'), true);
$importe = is_array($datos) ? ($datos['importe'] ?? null) : null;

if ((!is_int($importe) && !is_float($importe)) || $importe <= 0) {
    responder(422, ['ok' => false, 'detalle' => 'El importe debe ser numérico y mayor que cero.']);
}

$archivo = sys_get_temp_dir() . '/patrones_idempotencia.json';
$gestor = fopen($archivo, 'c+');
if ($gestor === false) {
    responder(500, ['ok' => false, 'detalle' => 'No se pudo abrir el almacén temporal.']);
}

flock($gestor, LOCK_EX);
$contenido = stream_get_contents($gestor);
$registro = is_string($contenido) && $contenido !== ''
    ? (json_decode($contenido, true) ?: [])
    : [];

if (isset($registro[$clave])) {
    flock($gestor, LOCK_UN);
    fclose($gestor);
    responder(200, $registro[$clave] + ['repetido' => true]);
}

$pedido = [
    'ok' => true,
    'pedidoId' => 'PED-' . (count($registro) + 1),
    'importe' => round((float) $importe, 2),
    'clave' => $clave,
];

$registro[$clave] = $pedido;
ftruncate($gestor, 0);
rewind($gestor);
fwrite($gestor, json_encode($registro, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR));
flock($gestor, LOCK_UN);
fclose($gestor);

responder(201, $pedido + ['repetido' => false]);
