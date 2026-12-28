<?php
require_once defined('LAB_RETO') ? LAB_RETO : __DIR__ . '/../retos/php-c2.php';
$cerca = fn(float $a, float $b) => abs($a - $b) < 0.001;
return [
  'Existe interfaz TarifaEnvio' => fn() => interface_exists('TarifaEnvio') ?: 'Crea interface TarifaEnvio { public function coste(float $kg): float; }.',
  'EnvioNormal cumple TarifaEnvio' => fn() => (class_exists('EnvioNormal') && (new EnvioNormal) instanceof TarifaEnvio) ?: 'EnvioNormal debe implementar TarifaEnvio.',
  'EnvioExpress cumple TarifaEnvio' => fn() => (class_exists('EnvioExpress') && (new EnvioExpress) instanceof TarifaEnvio) ?: 'EnvioExpress debe implementar TarifaEnvio.',
  'calcularEnvio usa la estrategia recibida' => fn() => (class_exists('EnvioNormal') && class_exists('EnvioExpress') && $cerca(calcularEnvio(new EnvioNormal, 3.0), 12.0) && $cerca(calcularEnvio(new EnvioExpress, 2.0), 23.0)) ?: 'EnvioNormal(3) = 12 y EnvioExpress(2) = 23.',
  'Acepta una estrategia nueva sin tocar calcularEnvio' => function () use ($cerca) {
      if (!interface_exists('TarifaEnvio')) return 'Falta TarifaEnvio.';
      $falsa = new class implements TarifaEnvio { public function coste(float $kg): float { return $kg * 100; } };
      return $cerca(calcularEnvio($falsa, 2.0), 200.0) ?: 'calcularEnvio debe delegar en $tarifa->coste($kg).';
  },
];
