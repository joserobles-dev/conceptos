<?php
declare(strict_types=1);

require_once __DIR__ . '/reglas.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function responder(int $estado, array $carga): never {
    http_response_code($estado);
    echo json_encode($carga, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    exit;
}

$metodo = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$accion = $_GET['accion'] ?? '';

if ($metodo === 'GET' && $accion === 'reglas') {
    responder(200, [
        'ok' => true,
        'tiposIva' => ReglasFiscales::TIPOS_IVA,
    ]);
}

if ($metodo === 'POST' && $accion === 'calcular') {
    $bruto = file_get_contents('php://input');
    $datos = json_decode($bruto !== false ? $bruto : '', true);

    if (!is_array($datos) || (!is_int($datos['base'] ?? null) && !is_float($datos['base'] ?? null))) {
        responder(422, ['ok' => false, 'detalle' => 'Envía un JSON con base numérica y tipo.']);
    }

    $resultado = ReglasFiscales::calcular((float) $datos['base'], (string) ($datos['tipo'] ?? ''));
    responder($resultado['ok'] ? 200 : 422, $resultado);
}

responder(404, ['ok' => false, 'detalle' => 'Usa GET ?accion=reglas o POST ?accion=calcular.']);
