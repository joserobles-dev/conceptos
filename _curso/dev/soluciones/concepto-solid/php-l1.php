<?php
interface Volador {
    public function volar(): string;
}

class Ave {
    public function comer(): string { return 'come'; }
}

final class Gorrion extends Ave implements Volador {
    public function volar(): string { return 'vuela'; }
}

final class Pinguino extends Ave {
    public function nadar(): string { return 'nada'; }
}

function despegar(Volador $a): string {
    return $a->volar();
}
