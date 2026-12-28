<?php
$ruta = defined('LAB_RETO') ? LAB_RETO : __DIR__ . '/../retos/php-a1.php';
require_once $ruta;
$src = preg_replace('~//[^\n]*|/\*.*?\*/~s', '', (string) file_get_contents($ruta));
return [
  'Existe saludar()' => fn() => function_exists('saludar') ?: 'Crea function saludar(string $nombre): string.',
  'Saluda por el nombre' => fn() => saludar('Ana') === 'Hola, Ana' ?: 'saludar(\'Ana\') debe dar «Hola, Ana».',
  'Funciona con nombre vacío' => fn() => saludar('') === 'Hola, ' ?: 'saludar(\'\') debe dar «Hola, ».',
  'Sin clases' => fn() => !preg_match('/\bclass\b/', $src) ?: 'Para saludar no hace falta ninguna clase.',
  'Sin interfaces' => fn() => !preg_match('/\binterface\b/', $src) ?: 'Para saludar no hace falta ninguna interfaz.',
];
