<?php
require_once defined('LAB_RETO') ? LAB_RETO : __DIR__ . '/../retos/php-l1.php';
return [
  'Existe la interfaz Volador' => fn() => interface_exists('Volador') ?: 'Crea interface Volador { volar(): string }.',
  'Gorrion es un Ave que vuela' => fn() => (((new Gorrion) instanceof Ave) && ((new Gorrion) instanceof Volador) && (new Gorrion)->volar() === 'vuela') ?: 'Gorrion extiende Ave, implementa Volador y vuela.',
  'Pinguino sigue siendo un Ave' => fn() => (((new Pinguino) instanceof Ave) && (new Pinguino)->comer() === 'come') ?: 'Pinguino extiende Ave y come.',
  'Pinguino NO promete volar' => fn() => (!((new Pinguino) instanceof Volador) && !method_exists('Pinguino', 'volar')) ?: 'Un pingüino no debe implementar Volador ni tener volar().',
  'Ave ya no promete volar' => fn() => !method_exists('Ave', 'volar') ?: 'Quita volar() de Ave: solo come.',
  'Pinguino nada' => fn() => (new Pinguino)->nadar() === 'nada' ?: 'Pinguino::nadar() devuelve «nada».',
  'despegar() acepta cualquier Volador' => fn() => despegar(new Gorrion) === 'vuela' ?: 'despegar(Volador $a): string debe devolver $a->volar().',
];
