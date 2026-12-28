<?php
$ruta = defined('LAB_RETO') ? LAB_RETO : __DIR__ . '/../retos/php-e2.php';
require_once $ruta;
$src = preg_replace('~//[^\n]*|/\*.*?\*/~s', '', (string) file_get_contents($ruta));
return [
  'Existe filaDia()' => fn() => function_exists('filaDia') ?: 'Crea function filaDia(string $dia, string $horario): string.',
  'filaDia formatea una fila' => fn() => filaDia('Jueves', '13:00-23:00') === '<tr><td>Jueves</td><td>13:00-23:00</td></tr>' ?: 'Debe devolver <tr><td>Jueves</td><td>13:00-23:00</td></tr>.',
  'Existe tablaHorarios()' => fn() => function_exists('tablaHorarios') ?: 'Crea function tablaHorarios(array $dias): string.',
  'tablaHorarios une todas las filas' => fn() => tablaHorarios(['Lunes' => '13:00-23:00', 'Martes' => 'Cerrado']) === '<tr><td>Lunes</td><td>13:00-23:00</td></tr><tr><td>Martes</td><td>Cerrado</td></tr>' ?: 'Debe unir las filas generadas con filaDia().',
  'La plantilla <tr><td> aparece una sola vez' => fn() => substr_count($src, '<tr><td>') === 1 ?: '<tr><td> debe aparecer una única vez (en filaDia).',
];
