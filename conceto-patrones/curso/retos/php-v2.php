<?php
// Tu app espera Mailer { public function enviar(string $para, string $texto): string; }
// pero la librería externa solo tiene mandar(array $datos): string donde $datos = ['destino' => ..., 'cuerpo' => ...].
// Crea AdaptadorMailer que implemente Mailer y envuelva a LibreriaCorreoExterna.

interface Mailer {
    public function enviar(string $para, string $texto): string;
}

final class LibreriaCorreoExterna {
    public function mandar(array $datos): string {
        return 'OK:' . $datos['destino'] . ':' . $datos['cuerpo'];
    }
}
