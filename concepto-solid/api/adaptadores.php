<?php
declare(strict_types=1);

require_once __DIR__ . '/contratos.php';

final class PasarelaBizum implements PasarelaPago {
    public function nombre(): string {
        return 'bizum';
    }

    public function cobrar(int $centimos): array {
        if ($centimos > 50_000) {
            return [
                'ok' => false,
                'referencia' => '',
                'detalle' => 'Bizum simulado rechaza importes superiores a 500,00 €.',
            ];
        }

        return [
            'ok' => true,
            'referencia' => 'BZM-' . $centimos,
            'detalle' => 'Cobro validado mediante adaptador Bizum.',
        ];
    }
}

final class PasarelaTarjeta implements PasarelaPago {
    public function nombre(): string {
        return 'tarjeta';
    }

    public function cobrar(int $centimos): array {
        return [
            'ok' => true,
            'referencia' => 'TRJ-' . $centimos,
            'detalle' => 'Cobro validado mediante adaptador Tarjeta.',
        ];
    }
}

