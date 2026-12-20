<?php
declare(strict_types=1);

final class ReglasFiscales {
    /** @var array<string, float> */
    public const TIPOS_IVA = [
        'general' => 0.21,
        'reducido' => 0.10,
        'superreducido' => 0.04,
    ];

    /**
     * @return array{ok: bool, tipo: string, tasa: float, base: float, total: float}
     */
    public static function calcular(float $base, string $tipo): array {
        $tasa = self::TIPOS_IVA[$tipo] ?? null;
        if ($tasa === null || $base < 0) {
            return [
                'ok' => false,
                'tipo' => $tipo,
                'tasa' => 0.0,
                'base' => $base,
                'total' => 0.0,
            ];
        }

        $totalCentimos = (int) round($base * (1 + $tasa) * 100);

        return [
            'ok' => true,
            'tipo' => $tipo,
            'tasa' => $tasa,
            'base' => round($base, 2),
            'total' => $totalCentimos / 100,
        ];
    }
}
