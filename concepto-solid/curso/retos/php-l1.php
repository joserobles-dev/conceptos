<?php
// RETO PHP · L — Pinguino hereda de Ave, que promete volar(), pero lanza un error al volar.
// Rediseña: Ave solo come() · interface Volador { volar(): string } · Gorrion (Ave + Volador, vuela)
// · Pinguino (Ave, sin volar, con nadar(): string que devuelve 'nada')
// · función despegar(Volador $a): string que devuelve $a->volar().
class Ave {
    public function comer(): string { return 'come'; }
    public function volar(): string { return 'vuela'; }
}
class Pinguino extends Ave {
    public function volar(): string { throw new Exception('No vuela'); }
}
