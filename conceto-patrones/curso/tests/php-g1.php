<?php
require_once defined('LAB_RETO') ? LAB_RETO : __DIR__ . '/../retos/php-g1.php';
$falso = fn() => new class implements RepositorioPedidos {
    public array $guardados = [];
    public function guardar(int $id, array $pedido): void { $this->guardados[$id] = $pedido; }
    public function buscar(int $id): ?array { return $this->guardados[$id] ?? null; }
};
return [
  'Existe la interfaz RepositorioPedidos' => fn() => interface_exists('RepositorioPedidos') ?: 'Crea interface RepositorioPedidos.',
  'RepositorioMemoria cumple la interfaz' => fn() => ((new RepositorioMemoria) instanceof RepositorioPedidos) ?: 'RepositorioMemoria debe implementar RepositorioPedidos.',
  'ServicioPedidos pide un repositorio' => fn() => (new ReflectionClass('ServicioPedidos'))->getConstructor()?->getParameters()[0]?->getType()?->getName() === 'RepositorioPedidos' ?: 'El constructor de ServicioPedidos debe recibir un RepositorioPedidos.',
  'crear() da ids 1, 2, 3…' => fn() => (function () { $s = new ServicioPedidos(new RepositorioMemoria); return [$s->crear(['a' => 1]), $s->crear(['b' => 2])] === [1, 2]; })() ?: 'crear() debe devolver 1 y después 2.',
  'obtener() devuelve lo guardado' => fn() => (function () { $s = new ServicioPedidos(new RepositorioMemoria); $id = $s->crear(['x' => 'y']); return $s->obtener($id) === ['x' => 'y']; })() ?: 'obtener(id) debe devolver los datos de crear().',
  'obtener() de un id inexistente da null' => fn() => (new ServicioPedidos(new RepositorioMemoria))->obtener(99) === null ?: 'Un id que no existe debe dar null.',
  'Usa el repositorio que le dan' => function () use ($falso) { $r = $falso(); $s = new ServicioPedidos($r); $s->crear(['z' => 1]); return ($r->guardados === [1 => ['z' => 1]]) ?: 'crear() debe guardar con el repositorio recibido.'; },
];
