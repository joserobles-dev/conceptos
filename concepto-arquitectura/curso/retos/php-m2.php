<?php
// FacturacionModulo lee directamente el array interno de PedidosModulo (rompiendo la frontera).
// Haz que PedidosModulo exponga totalDe(int $id): ?float y mantenga privado $pedidos,
// y que FacturacionModulo reciba PedidosModulo y use totalDe($id).

final class PedidosModulo {
    public array $pedidos = [1 => 25.0, 2 => 40.0];
}

final class FacturacionModulo {
    public function __construct(private PedidosModulo $pedidos) {}
    public function emitirFactura(int $idPedido): string {
        $total = $this->pedidos->pedidos[$idPedido] ?? null;
        return $total === null ? 'No existe' : 'Factura: ' . $total . ' €';
    }
}
