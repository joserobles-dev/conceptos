<?php
declare(strict_types=1);

require_once __DIR__ . '/adaptadores.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function responder(int $estado, array $carga): never {
    http_response_code($estado);
    echo json_encode($carga, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
    exit;
}

$metodo = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$accion = $_GET['accion'] ?? '';

if ($metodo === 'GET' && $accion === 'ejemplos') {
    responder(200, [
        'ok' => true,
        'principios' => [
            'S' => 'Responsabilidad única (SRP)',
            'O' => 'Abierto / cerrado (OCP)',
            'L' => 'Sustitución de Liskov (LSP)',
            'I' => 'Segregación de interfaces (ISP)',
            'D' => 'Inversión de dependencias (DIP)',
        ],
        'adaptadoresDisponibles' => ['bizum', 'tarjeta'],
    ]);
}

if ($metodo === 'POST' && $accion === 'validar-dip') {
    $cuerpoBruto = file_get_contents('php://input');
    $datos = json_decode($cuerpoBruto !== false ? $cuerpoBruto : '', true);

    if (!is_array($datos)) {
        responder(400, [
            'ok' => false,
            'detalle' => 'El cuerpo JSON no es válido.',
        ]);
    }

    $adaptadorId = (string) ($datos['adaptador'] ?? '');
    $importe = $datos['importe'] ?? null;

    if (!is_int($importe) && !is_float($importe)) {
        responder(422, [
            'ok' => false,
            'detalle' => 'El campo importe debe ser numérico.',
        ]);
    }

    $pasarela = match ($adaptadorId) {
        'bizum' => new PasarelaBizum(),
        'tarjeta' => new PasarelaTarjeta(),
        default => null,
    };

    if ($pasarela === null) {
        responder(422, [
            'ok' => false,
            'detalle' => 'Adaptador no soportado. Usa "bizum" o "tarjeta".',
        ]);
    }

    $centimos = (int) round(((float) $importe) * 100);
    $procesador = new ProcesadorPedido($pasarela);
    $resultado = $procesador->confirmar($centimos);

    responder($resultado['ok'] ? 200 : 422, $resultado);
}

responder(404, [
    'ok' => false,
    'detalle' => 'Usa GET ?accion=ejemplos o POST ?accion=validar-dip.',
]);

