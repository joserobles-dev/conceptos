<?php
// RETO PHP · O — costeEnvio() se edita cada vez que se abre una zona nueva. Hazla «abierta».
// Crea: interface TarifaEnvio { public function coste(float $peso): float; }
//       CalculadoraEnvio con registrar(string $zona, TarifaEnvio $t): void y coste(string $zona, float $peso): float
//       (una zona sin registrar cuesta 15 € por kg)
// costeEnvio() debe seguir dando lo mismo: peninsula 4,5 €/kg, baleares 8, canarias 12, resto 15.
function costeEnvio(string $zona, float $peso): float {
    if ($zona === 'peninsula') return $peso * 4.5;
    if ($zona === 'baleares') return $peso * 8.0;
    if ($zona === 'canarias') return $peso * 12.0;
    return $peso * 15.0;
}
