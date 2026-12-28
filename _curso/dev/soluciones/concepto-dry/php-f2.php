<?php
const REGLAS_RESERVA = ['min' => 1, 'max' => 12];

function validarPersonas(int $n): bool {
    return $n >= REGLAS_RESERVA['min'] && $n <= REGLAS_RESERVA['max'];
}

function textoAyudaReserva(): string {
    return 'Entre ' . REGLAS_RESERVA['min'] . ' y ' . REGLAS_RESERVA['max'] . ' comensales';
}
