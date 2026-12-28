<?php
// RETO PHP · DRY (regla) — La regla del descuento está escrita en tres funciones.
// Crea UNA función descuento(int $hora): float y haz que las tres la usen.
// Regla: antes de las 16 h hay un 15 % de descuento; desde las 16 h, ninguno.
function precioWeb(float $p, int $h): float { return $p - $p * ($h < 16 ? 0.15 : 0); }
function precioTicket(float $p, int $h): float { return $p - $p * ($h < 16 ? 0.15 : 0); }
function precioTpv(float $p, int $h): float { return $p - $p * ($h < 16 ? 0.15 : 0); }
