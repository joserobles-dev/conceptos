<?php
// Los topes de reserva (minPersonas = 1, maxPersonas = 12) están escritos a mano en dos funciones.
// Crea una constante array REGLAS_RESERVA = ['min' => 1, 'max' => 12] y haz que ambas la lean.

function validarPersonas(int $n): bool {
    return $n >= 1 && $n <= 12;
}

function textoAyudaReserva(): string {
    return 'Entre 1 y 12 comensales';
}
