<?php
$ruta = defined('LAB_RETO') ? LAB_RETO : __DIR__ . '/../retos/php-r1.php';
require_once $ruta;
$src = preg_replace('~//[^\n]*|/\*.*?\*/~s', '', (string) file_get_contents($ruta));
$cerca = fn(float $a, float $b) => abs($a - $b) < 0.001;
return [
  'Existe descuento()' => fn() => function_exists('descuento') ?: 'Crea function descuento(int $hora): float.',
  'Antes de las 16 h: 15 %' => fn() => $cerca(descuento(10), 0.15) ?: 'descuento(10) debe dar 0,15.',
  'Desde las 16 h: sin descuento' => fn() => $cerca(descuento(18), 0.0) ?: 'descuento(18) debe dar 0.',
  'precioWeb usa la regla' => fn() => $cerca(precioWeb(100.0, 10), 85.0) ?: 'precioWeb(100, 10) = 85.',
  'precioTicket usa la regla' => fn() => $cerca(precioTicket(100.0, 18), 100.0) ?: 'precioTicket(100, 18) = 100.',
  'precioTpv usa la regla' => fn() => $cerca(precioTpv(100.0, 10), 85.0) ?: 'precioTpv(100, 10) = 85.',
  'La regla está escrita una sola vez' => fn() => substr_count($src, '0.15') === 1 ?: 'El 0.15 debe aparecer una única vez (en descuento()). Ahora aparece ' . substr_count($src, '0.15') . '.',
];
