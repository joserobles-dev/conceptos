<?php
require_once defined('LAB_RETO') ? LAB_RETO : __DIR__ . '/../retos/php-d1.php';
$falso = fn(bool $r) => new class($r) implements Mailer {
    public array $vistos = [];
    public function __construct(private bool $r) {}
    public function enviar(string $a, string $mensaje): bool { $this->vistos[] = $a; return $this->r; }
};
return [
  'Existe la interfaz Mailer' => fn() => interface_exists('Mailer') ?: 'Crea interface Mailer { enviar(string $a, string $mensaje): bool }.',
  'MailerSmtp cumple Mailer' => fn() => ((new MailerSmtp) instanceof Mailer) ?: 'MailerSmtp debe implementar Mailer.',
  'Pedido pide un Mailer en el constructor' => fn() => (new ReflectionClass('Pedido'))->getConstructor()?->getParameters()[0]?->getType()?->getName() === 'Mailer' ?: 'El constructor de Pedido debe recibir un Mailer.',
  'Pedido usa el mailer que le dan' => fn() => (new Pedido($falso(true)))->confirmar('a@b.es') === 'enviado a a@b.es' ?: 'Con un mailer que devuelve true: «enviado a a@b.es».',
  'Pedido avisa del fallo' => fn() => (new Pedido($falso(false)))->confirmar('a@b.es') === 'fallo' ?: 'Con un mailer que devuelve false: «fallo».',
  'El mailer recibe el email del cliente' => function () use ($falso) { $m = $falso(true); (new Pedido($m))->confirmar('x@y.es'); return $m->vistos === ['x@y.es'] ?: 'Pedido debe llamar a enviar() con el email.'; },
];
