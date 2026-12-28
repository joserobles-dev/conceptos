<?php
require_once defined('LAB_RETO') ? LAB_RETO : __DIR__ . '/../retos/php-o1.php';
$cerca = fn(float $a, float $b) => abs($a - $b) < 0.001;
return [
  'Existe la interfaz TarifaEnvio' => fn() => interface_exists('TarifaEnvio') ?: 'Crea interface TarifaEnvio con coste(float $peso): float.',
  'Existe la clase CalculadoraEnvio' => fn() => class_exists('CalculadoraEnvio') ?: 'Crea la clase CalculadoraEnvio.',
  'Una zona sin registrar cuesta 15 €/kg' => fn() => $cerca((new CalculadoraEnvio)->coste('zona-rara', 2), 30.0) ?: 'Sin tarifa registrada: 15 € por kg (2 kg = 30).',
  'Se añade una zona nueva sin tocar la clase' => function () use ($cerca) {
    $c = new CalculadoraEnvio();
    $c->registrar('luna', new class implements TarifaEnvio { public function coste(float $p): float { return $p * 100; } });
    return $cerca($c->coste('luna', 2), 200.0) ?: 'Una tarifa registrada debe aplicarse.';
  },
  'Dos zonas conviven' => function () use ($cerca) {
    $c = new CalculadoraEnvio();
    $c->registrar('a', new class implements TarifaEnvio { public function coste(float $p): float { return $p * 2; } });
    $c->registrar('b', new class implements TarifaEnvio { public function coste(float $p): float { return $p * 3; } });
    return ($cerca($c->coste('a', 1), 2.0) && $cerca($c->coste('b', 1), 3.0)) ?: 'Cada zona usa su propia tarifa.';
  },
  'costeEnvio sigue igual · península' => fn() => $cerca(costeEnvio('peninsula', 2), 9.0) ?: '2 kg a la península = 9.',
  'costeEnvio sigue igual · baleares' => fn() => $cerca(costeEnvio('baleares', 2), 16.0) ?: '2 kg a Baleares = 16.',
  'costeEnvio sigue igual · canarias' => fn() => $cerca(costeEnvio('canarias', 2), 24.0) ?: '2 kg a Canarias = 24.',
  'costeEnvio sigue igual · resto' => fn() => $cerca(costeEnvio('marte', 2), 30.0) ?: '2 kg al resto = 30.',
];
