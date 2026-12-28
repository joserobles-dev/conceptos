<?php
$ruta = defined('LAB_RETO') ? LAB_RETO : __DIR__ . '/../retos/php-f2.php';
require_once $ruta;
$src = preg_replace('~//[^\n]*|/\*.*?\*/~s', '', (string) file_get_contents($ruta));
return [
  'Existe REGLAS_RESERVA' => fn() => defined('REGLAS_RESERVA') ?: 'Define const REGLAS_RESERVA = [\'min\' => 1, \'max\' => 12];.',
  'REGLAS_RESERVA tiene min=1 y max=12' => fn() => (defined('REGLAS_RESERVA') && (REGLAS_RESERVA['min'] ?? null) === 1 && (REGLAS_RESERVA['max'] ?? null) === 12) ?: 'REGLAS_RESERVA debe tener min => 1 y max => 12.',
  'validarPersonas respeta los límites' => fn() => (validarPersonas(1) === true && validarPersonas(12) === true && validarPersonas(0) === false && validarPersonas(13) === false) ?: 'Acepta de 1 a 12 comensales.',
  'textoAyudaReserva usa los límites' => fn() => textoAyudaReserva() === 'Entre 1 y 12 comensales' ?: 'Debe devolver "Entre 1 y 12 comensales".',
  '1 y 12 aparecen una sola vez' => fn() => (preg_match_all('/\b1\b/', $src) === 1 && preg_match_all('/\b12\b/', $src) === 1) ?: 'Los números 1 y 12 deben aparecer una única vez (en REGLAS_RESERVA).',
];
