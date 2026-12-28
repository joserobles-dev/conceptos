<?php
interface RepositorioPedidos {
    public function guardar(int $id, array $pedido): void;
    public function buscar(int $id): ?array;
}

final class RepositorioMemoria implements RepositorioPedidos {
    private array $datos = [];
    public function guardar(int $id, array $pedido): void { $this->datos[$id] = $pedido; }
    public function buscar(int $id): ?array { return $this->datos[$id] ?? null; }
}

final class ServicioPedidos {
    private int $ultimo = 0;
    public function __construct(private RepositorioPedidos $repo) {}
    public function crear(array $d): int {
        $id = ++$this->ultimo;
        $this->repo->guardar($id, $d);
        return $id;
    }
    public function obtener(int $id): ?array {
        return $this->repo->buscar($id);
    }
}
