<?php
interface RepositorioUsuarios {
    public function existe(string $email): bool;
    public function guardar(string $email): void;
}

interface Notificador {
    public function avisar(string $email): void;
}

final class AltaUsuario {
    public function __construct(private RepositorioUsuarios $repo, private Notificador $n) {}
    public function ejecutar(string $email): string {
        if ($this->repo->existe($email)) return 'ya existe';
        $this->repo->guardar($email);
        $this->n->avisar($email);
        return 'alta: ' . $email;
    }
}
