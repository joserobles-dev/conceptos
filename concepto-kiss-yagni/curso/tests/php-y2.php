<?php
$ruta = defined('LAB_RETO') ? LAB_RETO : __DIR__ . '/../retos/php-y2.php';
require_once $ruta;
$src = preg_replace('~//[^\n]*|/\*.*?\*/~s', '', (string) file_get_contents($ruta));
$rf = new ReflectionFunction('crearTicket');
return [
  'Existe crearTicket()' => fn() => function_exists('crearTicket') ?: 'Mantén crearTicket(string $plato, float $precio): string.',
  'Formatea en euros con coma' => fn() => crearTicket('Paella', 14.5) === 'Paella: 14,50 €' ?: 'crearTicket(\'Paella\', 14.5) debe devolver "Paella: 14,50 €".',
  'Solo tiene 2 parámetros' => fn() => $rf->getNumberOfParameters() === 2 ?: 'Quita los parámetros que nadie usa: deja solo $plato y $precio.',
  'Sin código especulativo (xml, USD, LOGO)' => fn() => !preg_match('/xml|USD|LOGO|Dish:/i', $src) ?: 'Elimina las ramas especulativas (xml, USD, inglés, logo).',
];
