<?php
// RETO PHP · Capas — Una sola función hace de controlador, servicio y repositorio. Sepárala en tres clases.
// PedidoRepository::guardar(array $p): int  → guarda en memoria y devuelve un id (1, 2, 3…).
// PedidoService (recibe un PedidoRepository)::crear(string $cliente, float $base): array
//     → ['id' => …, 'cliente' => …, 'total' => la base con IVA del 21 %, redondeada a 2 decimales]. No devuelve HTML.
// PedidoController (recibe un PedidoService)::crear(array $post): string
//     → HTML con el id, el cliente y el total, a partir de $post['cliente'] y $post['base'].
function crearPedidoWeb(array $post): string {
    static $guardados = [];
    $total = round((float) $post['base'] * 1.21, 2);
    $guardados[] = ['cliente' => $post['cliente'], 'total' => $total];
    return '<p>Pedido ' . count($guardados) . ' de ' . htmlspecialchars($post['cliente']) . ': ' . $total . ' €</p>';
}
