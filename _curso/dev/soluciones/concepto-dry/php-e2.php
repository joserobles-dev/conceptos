<?php
function filaDia(string $dia, string $horario): string {
    return '<tr><td>' . $dia . '</td><td>' . $horario . '</td></tr>';
}

function tablaHorarios(array $dias): string {
    $html = '';
    foreach ($dias as $dia => $horario) {
        $html .= filaDia((string) $dia, (string) $horario);
    }
    return $html;
}
