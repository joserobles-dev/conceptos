<?php
interface TarifaEnvio {
    public function coste(float $peso): float;
}

final class CalculadoraEnvio {
    private array $tarifas = [];
    public function registrar(string $zona, TarifaEnvio $t): void {
        $this->tarifas[$zona] = $t;
    }
    public function coste(string $zona, float $peso): float {
        return isset($this->tarifas[$zona]) ? $this->tarifas[$zona]->coste($peso) : $peso * 15.0;
    }
}

function costeEnvio(string $zona, float $peso): float {
    $c = new CalculadoraEnvio();
    $c->registrar('peninsula', new class implements TarifaEnvio { public function coste(float $p): float { return $p * 4.5; } });
    $c->registrar('baleares', new class implements TarifaEnvio { public function coste(float $p): float { return $p * 8.0; } });
    $c->registrar('canarias', new class implements TarifaEnvio { public function coste(float $p): float { return $p * 12.0; } });
    return $c->coste($zona, $peso);
}
