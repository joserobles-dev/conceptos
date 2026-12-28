<?php
// Al recibir un POST, esta función devuelve HTML directamente (y al pulsar F5 se repite el pedido).
// Aplica el patrón PRG en manejarFormulario(string $metodo, array $datos, callable $guardar): array:
// - Si $metodo === 'POST', llama a $guardar($datos) y devuelve ['status' => 303, 'location' => '/pedido/ok'].
// - Si $metodo === 'GET', devuelve ['status' => 200, 'html' => '<p>Pedido listo</p>'].

function manejarFormulario(string $metodo, array $datos, callable $guardar): array {
    if ($metodo === 'POST') {
        $guardar($datos);
        return ['status' => 200, 'html' => '<p>Pedido guardado</p>'];
    }
    return ['status' => 200, 'html' => '<form method="post"></form>'];
}
