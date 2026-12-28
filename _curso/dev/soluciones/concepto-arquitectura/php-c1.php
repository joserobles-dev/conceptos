<?php
final class PedidoRepository {
    private array $d = [];
    public function guardar(array $p): int {
        $this->d[] = $p;
        return count($this->d);
    }
}

final class PedidoService {
    public function __construct(private PedidoRepository $repo) {}
    public function crear(string $cliente, float $base): array {
        $p = ['cliente' => $cliente, 'total' => round($base * 1.21, 2)];
        $p['id'] = $this->repo->guardar($p);
        return $p;
    }
}

final class PedidoController {
    public function __construct(private PedidoService $s) {}
    public function crear(array $post): string {
        $p = $this->s->crear((string) ($post['cliente'] ?? ''), (float) ($post['base'] ?? 0));
        return '<p>Pedido ' . $p['id'] . ' de ' . htmlspecialchars($p['cliente']) . ': ' . $p['total'] . ' €</p>';
    }
}
