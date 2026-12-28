<?php
// Solo necesitamos generar un ticket en texto simple en euros.
// Quita los parámetros especulativos ($moneda, $idioma, $formato, $conLogo) y deja crearTicket(string $plato, float $precio): string.

function crearTicket(string $plato, float $precio, string $moneda = 'EUR', string $idioma = 'es', string $formato = 'texto', bool $conLogo = false): string {
    if ($formato === 'xml') return '<ticket>' . $plato . '</ticket>';
    if ($idioma === 'en') return 'Dish: ' . $plato;
    $simbolo = $moneda === 'USD' ? '$' : '€';
    return ($conLogo ? "[LOGO] " : "") . $plato . ': ' . number_format($precio, 2, ',', '') . ' ' . $simbolo;
}
