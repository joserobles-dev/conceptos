<?php
// Cada tarifa nueva obliga a editar calcularEnvio().
// Crea la interfaz TarifaEnvio { public function coste(float $kg): float; },
// las clases EnvioNormal ($kg * 4) y EnvioExpress ($kg * 9 + 5),
// y haz que calcularEnvio(TarifaEnvio $tarifa, float $kg): float use la estrategia recibida.

function calcularEnvio(string $tipo, float $kg): float {
    if ($tipo === 'normal') return $kg * 4;
    if ($tipo === 'express') return $kg * 9 + 5;
    return 0.0;
}
