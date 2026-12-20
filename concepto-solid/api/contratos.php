<?php
declare(strict_types=1);

interface PasarelaPago {
    public function nombre(): string;

    /**
     * @return array{ok: bool, referencia: string, detalle: string}
     */
    public function cobrar(int $centimos): array;
}

final class ProcesadorPedido {
    public function __construct(
        private readonly PasarelaPago $pasarela
    ) {}

    /**
     * @return array{
     *   ok: bool,
     *   adaptador: string,
     *   centimos: int,
     *   referencia: string,
     *   detalle: string
     * }
     */
    public function confirmar(int $centimos): array {
        if ($centimos <= 0) {
            return [
                'ok' => false,
                'adaptador' => $this->pasarela->nombre(),
                'centimos' => $centimos,
                'referencia' => '',
                'detalle' => 'El importe debe ser mayor que cero.',
            ];
        }

        $resultado = $this->pasarela->cobrar($centimos);

        return [
            'ok' => $resultado['ok'],
            'adaptador' => $this->pasarela->nombre(),
            'centimos' => $centimos,
            'referencia' => $resultado['referencia'],
            'detalle' => $resultado['detalle'],
        ];
    }
}

