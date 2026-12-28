<?php
function puedeReservar(?array $mesa, int $comensales): bool {
    if ($mesa === null || empty($mesa['libre'])) {
        return false;
    }
    return $comensales >= 1 && $comensales <= 6;
}
