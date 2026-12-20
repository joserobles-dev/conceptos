<?php
declare(strict_types=1);

final readonly class Reserva {
    public string $sala;

    public function __construct(string $sala) {
        $limpia = trim($sala);
        if ($limpia === '') {
            throw new InvalidArgumentException('El nombre de la sala es obligatorio.');
        }
        $this->sala = $limpia;
    }
}

interface RepositorioReservas {
    /**
     * @return array{adaptador: string, sala: string, totalGuardadas: int}
     */
    public function guardar(Reserva $reserva): array;
}

final class RegistrarReserva {
    public function __construct(
        private readonly RepositorioReservas $puerto
    ) {}

    /**
     * @return array{adaptador: string, sala: string, totalGuardadas: int}
     */
    public function ejecutar(string $sala): array {
        return $this->puerto->guardar(new Reserva($sala));
    }
}
