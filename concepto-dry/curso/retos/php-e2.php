<?php
// La plantilla de fila <tr><td>...</td></tr> está copiada tres veces.
// Crea filaDia(string $dia, string $horario): string y tablaHorarios(array $dias): string.

function tablaLunesAMiercoles(): string {
    $html = '';
    $html .= '<tr><td>Lunes</td><td>13:00-23:00</td></tr>';
    $html .= '<tr><td>Martes</td><td>13:00-23:00</td></tr>';
    $html .= '<tr><td>Miércoles</td><td>Cerrado</td></tr>';
    return $html;
}
