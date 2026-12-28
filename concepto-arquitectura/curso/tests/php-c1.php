<?php
require_once defined('LAB_RETO') ? LAB_RETO : __DIR__ . '/../retos/php-c1.php';
$param = fn(string $clase) => (new ReflectionClass($clase))->getConstructor()?->getParameters()[0]?->getType()?->getName();
return [
  'Existe PedidoRepository' => fn() => class_exists('PedidoRepository') ?: 'Crea la clase PedidoRepository.',
  'El repositorio guarda y da ids 1, 2…' => fn() => (function () { $r = new PedidoRepository; return [$r->guardar(['a' => 1]), $r->guardar(['b' => 2])] === [1, 2]; })() ?: 'guardar() debe devolver 1 y después 2.',
  'Existe PedidoService' => fn() => class_exists('PedidoService') ?: 'Crea la clase PedidoService.',
  'El servicio pide un repositorio' => fn() => $param('PedidoService') === 'PedidoRepository' ?: 'El constructor de PedidoService debe recibir un PedidoRepository.',
  'El servicio calcula el total con IVA' => fn() => (function () { $p = (new PedidoService(new PedidoRepository))->crear('Ana', 100.0); return abs($p['total'] - 121.0) < 0.001 && $p['cliente'] === 'Ana' && $p['id'] === 1; })() ?: 'crear(\'Ana\', 100) debe dar id 1, cliente Ana y total 121.',
  'El servicio no devuelve HTML' => fn() => !str_contains(json_encode((new PedidoService(new PedidoRepository))->crear('Ana', 10.0)), '<') ?: 'El servicio devuelve datos, no HTML.',
  'Existe PedidoController' => fn() => class_exists('PedidoController') ?: 'Crea la clase PedidoController.',
  'El controlador pide un servicio' => fn() => $param('PedidoController') === 'PedidoService' ?: 'El constructor de PedidoController debe recibir un PedidoService.',
  'El controlador devuelve HTML con el total' => fn() => (function () { $h = (new PedidoController(new PedidoService(new PedidoRepository)))->crear(['cliente' => 'Ana', 'base' => '100']); return str_contains($h, '<') && str_contains($h, '121') && str_contains($h, 'Ana'); })() ?: 'Debe devolver HTML con el cliente y el total (121).',
];
