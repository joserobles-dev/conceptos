<?php
$ruta = defined('LAB_RETO') ? LAB_RETO : __DIR__ . '/../retos/php-k2.php';
require_once $ruta;
$src = preg_replace('~//[^\n]*|/\*.*?\*/~s', '', (string) file_get_contents($ruta));
return [
  'Existe puedeReservar()' => fn() => function_exists('puedeReservar') ?: 'Mantén function puedeReservar(?array $mesa, int $comensales): bool.',
  'Acepta mesa libre y 1..6 comensales' => fn() => (puedeReservar(['libre' => true], 4) === true && puedeReservar(['libre' => true], 6) === true) ?: 'Debe aceptar mesa libre con 1 a 6 comensales.',
  'Rechaza null, ocupada o fuera de rango' => fn() => (puedeReservar(null, 2) === false && puedeReservar(['libre' => false], 2) === false && puedeReservar(['libre' => true], 0) === false && puedeReservar(['libre' => true], 7) === false) ?: 'Debe rechazar null, ocupada, 0 o >6 comensales.',
  'Sin else innecesarios' => fn() => !preg_match('/\belse\b/', $src) ?: 'Con retornos tempranos no hace falta ningún else.',
  'Sin doble negación' => fn() => !preg_match('/!\s*\(/', $src) ?: 'Evita negaciones envueltas como !(...); usa condiciones positivas.',
];
