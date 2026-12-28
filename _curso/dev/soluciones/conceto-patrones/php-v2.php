<?php
interface Mailer {
    public function enviar(string $para, string $texto): string;
}

final class LibreriaCorreoExterna {
    public function mandar(array $datos): string {
        return 'OK:' . $datos['destino'] . ':' . $datos['cuerpo'];
    }
}

final class AdaptadorMailer implements Mailer {
    public function __construct(private LibreriaCorreoExterna $lib) {}
    public function enviar(string $para, string $texto): string {
        return $this->lib->mandar(['destino' => $para, 'cuerpo' => $texto]);
    }
}
