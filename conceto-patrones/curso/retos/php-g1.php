<?php
// RETO PHP · Repository — ServicioPedidos guarda en una variable global. Separa el almacenamiento.
// Crea: interface RepositorioPedidos { guardar(int $id, array $pedido): void; buscar(int $id): ?array; }
//       class RepositorioMemoria implements RepositorioPedidos
// ServicioPedidos recibe un RepositorioPedidos en el constructor; crear(array $datos): int (id desde 1, autoincremental,
// lo guarda con el repositorio) y obtener(int $id): ?array (null si no existe).
$GLOBALS['pedidos'] = [];
final class ServicioPedidos {
    public function crear(array $datos): int { $id = count($GLOBALS['pedidos']) + 1; $GLOBALS['pedidos'][$id] = $datos; return $id; }
    public function obtener(int $id): ?array { return $GLOBALS['pedidos'][$id] ?? null; }
}
