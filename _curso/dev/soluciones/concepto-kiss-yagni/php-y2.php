<?php
function crearTicket(string $plato, float $precio): string {
    return $plato . ': ' . number_format($precio, 2, ',', '') . ' €';
}
