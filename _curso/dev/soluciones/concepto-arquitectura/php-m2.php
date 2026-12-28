<?php
final class PedidosModulo {
    private array $pedidos = [1 => 25.0, 2 => 40.0];
    public function totalDe(int $id): ?float {
        return $this->pedidos[$id] ?? null;
    }
}

final class FacturacionModulo {
    public function __construct(private PedidosModulo $pedidos) {}
    public function emitirFactura(int $idPedido): string {
        $total = $this->pedidos->totalDe($idPedido);
        return $total === null ? 'No existe' : 'Factura: ' . $total . ' €';
    }
}
