<?php
function manejarFormulario(string $metodo, array $datos, callable $guardar): array {
    if ($metodo === 'POST') {
        $guardar($datos);
        return ['status' => 303, 'location' => '/pedido/ok'];
    }
    return ['status' => 200, 'html' => '<p>Pedido listo</p>'];
}
