<?php
require_once defined('LAB_RETO') ? LAB_RETO : __DIR__ . '/../retos/php-o2.php';
return [
  'Reserva válida entre 1 y 6 comensales' => fn() => ((new Reserva(4))->comensales === 4) ?: 'Debe aceptar 4 comensales.',
  'Rechaza 0 o >6 comensales con InvalidArgumentException' => function () {
      $ok0 = false; $ok7 = false;
      try { new Reserva(0); } catch (InvalidArgumentException) { $ok0 = true; }
      try { new Reserva(7); } catch (InvalidArgumentException) { $ok7 = true; }
      return ($ok0 && $ok7) ?: 'Debe lanzar InvalidArgumentException si comensales < 1 o > 6.';
  },
  'Existe esValidaParaTerraza()' => fn() => method_exists('Reserva', 'esValidaParaTerraza') ?: 'Añade public function esValidaParaTerraza(bool $llueve): bool.',
  'Terraza: sin lluvia y <= 4 comensales' => fn() => ((new Reserva(4))->esValidaParaTerraza(false) === true && (new Reserva(4))->esValidaParaTerraza(true) === false && (new Reserva(5))->esValidaParaTerraza(false) === false) ?: 'Terraza solo es válida si no llueve y hay <= 4 comensales.',
];
