<?php
// RETO PHP · S — procesarPedido() cambia por tres motivos: fórmula, texto del ticket y registro.
// Crea: CalculadoraIVA::total(array $lineas, int $descuento = 0): float
//       FormateadorTicket::formatear(float $total): string
//       RegistroPedidos (constructor con la ruta) ::anotar(string $linea): void
// Nueva regla del negocio: el descuento nunca puede superar el 50 %.
// procesarPedido() debe seguir devolviendo lo mismo, solo orquestando.
function procesarPedido(array $lineas, int $descuento = 0, ?string $log = null): string {
    $subtotal = 0.0;
    foreach ($lineas as $l) { $subtotal += $l['precio'] * $l['cantidad']; }
    $subtotal -= $subtotal * $descuento / 100;
    $total = round($subtotal * 1.21, 2);
    $texto = 'TOTAL: ' . number_format($total, 2, ',', '.') . ' €';
    file_put_contents($log ?? sys_get_temp_dir() . '/pedidos.log', $texto . PHP_EOL, FILE_APPEND);
    return $texto;
}
