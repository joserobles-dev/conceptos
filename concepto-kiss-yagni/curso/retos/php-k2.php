<?php
// Esta función tiene demasiados if anidados y negaciones innecesarias.
// Simplifícala con retornos tempranos (guard clauses) y condiciones positivas.

function puedeReservar(?array $mesa, int $comensales): bool {
    if ($mesa !== null) {
        if (!empty($mesa['libre']) && $mesa['libre'] === true) {
            if (!($comensales <= 0) && !($comensales > 6)) {
                return true;
            } else {
                return false;
            }
        } else {
            return false;
        }
    } else {
        return false;
    }
}
