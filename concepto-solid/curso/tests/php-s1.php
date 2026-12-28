<?php
require_once defined('LAB_RETO') ? LAB_RETO : __DIR__ . '/../retos/php-s1.php';
$l = [['precio' => 50, 'cantidad' => 2]];
$tmp = sys_get_temp_dir() . '/lab-s1-' . uniqid() . '.log';
$def = sys_get_temp_dir() . '/pedidos.log';
$cerca = fn(float $a, float $b) => abs($a - $b) < 0.001;
return [
  'Existe la clase CalculadoraIVA' => fn() => class_exists('CalculadoraIVA') ?: 'Crea la clase CalculadoraIVA.',
  'total() suma y aplica el 21 %' => fn() => $cerca((new CalculadoraIVA)->total($l), 121.0) ?: 'Con 2 × 50 € debería dar 121.',
  'Descuento del 10 %' => fn() => $cerca((new CalculadoraIVA)->total($l, 10), 108.9) ?: 'Con 10 % debería dar 108,9.',
  'Descuento máximo 50 %' => fn() => $cerca((new CalculadoraIVA)->total($l, 80), 60.5) ?: 'Con 80 % pedido debe aplicarse solo el 50 % (60,5).',
  'Calcular NO escribe en disco' => function () use ($l, $def) {
    @unlink($def); (new CalculadoraIVA)->total($l);
    return !file_exists($def) ?: 'Calcular no debería tocar ficheros: eso es otro motivo de cambio.';
  },
  'FormateadorTicket::formatear()' => fn() => (new FormateadorTicket)->formatear(121.0) === 'TOTAL: 121,00 €' ?: 'Esperaba «TOTAL: 121,00 €».',
  'RegistroPedidos::anotar() escribe en su fichero' => function () use ($tmp) {
    (new RegistroPedidos($tmp))->anotar('hola');
    return (is_file($tmp) && str_contains(file_get_contents($tmp), 'hola')) ?: 'anotar() debe añadir la línea al fichero.';
  },
  'procesarPedido() sigue funcionando' => function () use ($l, $tmp) {
    @unlink($tmp);
    return (procesarPedido($l, 0, $tmp) === 'TOTAL: 121,00 €' && str_contains((string) @file_get_contents($tmp), '121,00')) ?: 'procesarPedido() ya no devuelve/anota lo mismo.';
  },
];
