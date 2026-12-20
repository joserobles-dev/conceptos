<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'detalle' => 'Usa POST con JSON { "subtotal": 38 }.'], JSON_UNESCAPED_UNICODE);
    exit;
}

$datos = json_decode((string) file_get_contents('php://input'), true);
$subtotal = is_array($datos) ? ($datos['subtotal'] ?? null) : null;

if ((!is_int($subtotal) && !is_float($subtotal)) || $subtotal < 0) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'detalle' => 'Indica un subtotal numérico mayor o igual que 0.'], JSON_UNESCAPED_UNICODE);
    exit;
}

$subtotalCentimos = (int) round(((float) $subtotal) * 100);
$envioCentimos = $subtotalCentimos >= 5000 ? 0 : 495;

echo json_encode([
    'ok' => true,
    'subtotal' => $subtotalCentimos / 100,
    'envio' => $envioCentimos / 100,
    'total' => ($subtotalCentimos + $envioCentimos) / 100,
], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
