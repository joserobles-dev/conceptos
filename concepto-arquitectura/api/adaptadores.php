<?php
declare(strict_types=1);

require_once __DIR__ . '/dominio.php';

final class AdaptadorEnMemoria implements RepositorioReservas {
    /** @var list<string> */
    private array $salas = [];

    public function guardar(Reserva $reserva): array {
        $this->salas[] = $reserva->sala;
        return [
            'adaptador' => 'memoria',
            'sala' => $reserva->sala,
            'totalGuardadas' => count($this->salas),
        ];
    }
}

final class AdaptadorArchivoJson implements RepositorioReservas {
    public function __construct(private readonly string $ruta) {}

    public function guardar(Reserva $reserva): array {
        $gestor = fopen($this->ruta, 'c+');
        if ($gestor === false) {
            throw new RuntimeException('No se pudo abrir el archivo de reservas.');
        }

        flock($gestor, LOCK_EX);
        $bruto = stream_get_contents($gestor);
        $lista = is_string($bruto) && $bruto !== ''
            ? (json_decode($bruto, true) ?: [])
            : [];
        $lista[] = $reserva->sala;

        ftruncate($gestor, 0);
        rewind($gestor);
        fwrite($gestor, json_encode($lista, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR));
        flock($gestor, LOCK_UN);
        fclose($gestor);

        return [
            'adaptador' => 'archivo',
            'sala' => $reserva->sala,
            'totalGuardadas' => count($lista),
        ];
    }
}
