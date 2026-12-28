<?php
require_once defined('LAB_RETO') ? LAB_RETO : __DIR__ . '/../retos/php-h1.php';
$repo = fn() => new class implements RepositorioUsuarios {
    public array $e = [];
    public function existe(string $email): bool { return in_array($email, $this->e, true); }
    public function guardar(string $email): void { $this->e[] = $email; }
};
$noti = fn() => new class implements Notificador {
    public array $av = [];
    public function avisar(string $email): void { $this->av[] = $email; }
};
$tipos = fn() => array_map(fn($p) => $p->getType()?->getName(), (new ReflectionClass('AltaUsuario'))->getConstructor()?->getParameters() ?? []);
return [
  'Existe el puerto RepositorioUsuarios' => fn() => interface_exists('RepositorioUsuarios') ?: 'Crea interface RepositorioUsuarios.',
  'Existe el puerto Notificador' => fn() => interface_exists('Notificador') ?: 'Crea interface Notificador.',
  'AltaUsuario pide los dos puertos' => fn() => $tipos() === ['RepositorioUsuarios', 'Notificador'] ?: 'El constructor debe recibir (RepositorioUsuarios, Notificador).',
  'Da de alta un email nuevo' => fn() => (new AltaUsuario($repo(), $noti()))->ejecutar('a@b.es') === 'alta: a@b.es' ?: 'Debe devolver «alta: a@b.es».',
  'Guarda y avisa con los adaptadores recibidos' => function () use ($repo, $noti) { $r = $repo(); $n = $noti(); (new AltaUsuario($r, $n))->ejecutar('a@b.es'); return ($r->e === ['a@b.es'] && $n->av === ['a@b.es']) ?: 'Debe guardar y avisar usando los puertos.'; },
  'Un email repetido da «ya existe» y no avisa' => function () use ($repo, $noti) { $r = $repo(); $n = $noti(); $c = new AltaUsuario($r, $n); $c->ejecutar('a@b.es'); $x = $c->ejecutar('a@b.es'); return ($x === 'ya existe' && count($n->av) === 1) ?: 'La segunda vez: «ya existe» y sin nuevo aviso.'; },
];
