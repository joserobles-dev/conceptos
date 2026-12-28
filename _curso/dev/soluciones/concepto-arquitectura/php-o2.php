<?php
final class Reserva {
    public function __construct(public int $comensales) {
        if ($comensales < 1 || $comensales > 6) {
            throw new InvalidArgumentException('Entre 1 y 6 comensales');
        }
    }
    public function esValidaParaTerraza(bool $llueve): bool {
        return !$llueve && $this->comensales <= 4;
    }
}
