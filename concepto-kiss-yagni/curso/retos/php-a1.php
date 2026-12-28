<?php
// RETO PHP · KISS (capas) — Para saludar se usan una interfaz, dos clases y una fábrica.
// Déjalo en una sola función: saludar(string $nombre): string que devuelva 'Hola, ' seguido del nombre. Sin clases ni interfaces.
interface Saludador { public function saludar(string $n): string; }
final class SaludadorSimple implements Saludador { public function saludar(string $n): string { return 'Hola, ' . $n; } }
final class FabricaSaludadores { public function crear(): Saludador { return new SaludadorSimple(); } }
final class ServicioSaludo {
    public function __construct(private FabricaSaludadores $f) {}
    public function ejecutar(string $n): string { return $this->f->crear()->saludar($n); }
}
