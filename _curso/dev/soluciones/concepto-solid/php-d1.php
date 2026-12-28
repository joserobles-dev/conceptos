<?php
interface Mailer {
    public function enviar(string $a, string $mensaje): bool;
}

final class MailerSmtp implements Mailer {
    public function enviar(string $a, string $mensaje): bool { return true; }
}

final class Pedido {
    public function __construct(private Mailer $mailer) {}
    public function confirmar(string $email): string {
        return $this->mailer->enviar($email, 'Confirmado') ? 'enviado a ' . $email : 'fallo';
    }
}
