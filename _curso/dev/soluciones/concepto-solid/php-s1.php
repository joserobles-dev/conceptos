<?php
final class CalculadoraIVA {
    public function total(array $lineas, int $descuento = 0): float {
        $descuento = max(0, min(50, $descuento));
        $sub = 0.0;
        foreach ($lineas as $l) {
            $sub += $l['precio'] * $l['cantidad'];
        }
        $conDto = $sub * (1 - $descuento / 100);
        return round($conDto * 1.21, 2);
    }
}

final class FormateadorTicket {
    public function formatear(float $total): string {
        return 'TOTAL: ' . number_format($total, 2, ',', '') . ' €';
    }
}

final class RegistroPedidos {
    public function __construct(private string $ruta) {}
    public function anotar(string $linea): void {
        file_put_contents($this->ruta, $linea . "\n", FILE_APPEND);
    }
}

function procesarPedido(array $lineas, int $descuento = 0, ?string $ruta = null): string {
    $total = (new CalculadoraIVA())->total($lineas, $descuento);
    $txt = (new FormateadorTicket())->formatear($total);
    if ($ruta !== null) {
        (new RegistroPedidos($ruta))->anotar($txt);
    }
    return $txt;
}
