<?php
// El dominio (Reserva) depende de un supuesto servicio de correo y valida con $_POST.
// Déjalo como dominio puro:
// - Reserva(int $comensales) con regla: si $comensales < 1 o $comensales > 6 lanza InvalidArgumentException
// - esValidaParaTerraza(bool $llueve): bool -> devuelve !$llueve && $this->comensales <= 4.

final class Reserva {
    public function __construct(public int $comensales) {
        // Falta validar invariante en el dominio
    }
}
