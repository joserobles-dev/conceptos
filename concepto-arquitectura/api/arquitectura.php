<?php
declare(strict_types=1);

require_once __DIR__ . '/adaptadores.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function responder(int $estado, array $carga): never {
    http_response_code($estado);
    echo json_encode($carga, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    responder(405, ['ok' => false, 'detalle' => 'Usa POST con JSON { "adaptador": "memoria", "sala": "Aula Norte" }.']);
}

$datos = json_decode((string) file_get_contents('php://input'), true);
if (!is_array($datos)) {
    responder(400, ['ok' => false, 'detalle' => 'JSON no válido.']);
}

$puerto = match ((string) ($datos['adaptador'] ?? '')) {
    'memoria' => new AdaptadorEnMemoria(),
    'archivo' => new AdaptadorArchivoJson(sys_get_temp_dir() . '/arq_hex_reservas.json'),
    default => null,
};

if ($puerto === null) {
    responder(422, ['ok' => false, 'detalle' => 'Adaptador inválido. Usa "memoria" o "archivo".']);
}

try {
    $caso = new RegistrarReserva($puerto);
    $resultado = $caso->ejecutar((string) ($datos['sala'] ?? ''));
    responder(201, ['ok' => true] + $resultado);
} catch (InvalidArgumentException $err) {
    responder(422, ['ok' => false, 'detalle' => $err->getMessage()]);
}
