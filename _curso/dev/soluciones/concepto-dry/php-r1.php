<?php
function descuento(int $hora): float {
    return $hora < 16 ? 0.15 : 0.0;
}
function precioWeb(float $p, int $h): float {
    return $p - $p * descuento($h);
}
function precioTicket(float $p, int $h): float {
    return $p - $p * descuento($h);
}
function precioTpv(float $p, int $h): float {
    return $p - $p * descuento($h);
}
