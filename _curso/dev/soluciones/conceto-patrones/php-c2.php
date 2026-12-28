<?php
interface TarifaEnvio {
    public function coste(float $kg): float;
}

final class EnvioNormal implements TarifaEnvio {
    public function coste(float $kg): float { return $kg * 4; }
}

final class EnvioExpress implements TarifaEnvio {
    public function coste(float $kg): float { return $kg * 9 + 5; }
}

function calcularEnvio(TarifaEnvio $tarifa, float $kg): float {
    return $tarifa->coste($kg);
}
