<?php
// RETO PHP · D — Pedido crea dentro su propio MailerSmtp: no se puede probar ni cambiar de proveedor.
// Crea interface Mailer { enviar(string $a, string $mensaje): bool }, haz que MailerSmtp la cumpla
// y que Pedido reciba un Mailer en el constructor. confirmar() devuelve 'enviado a ' . $email si enviar() da true, o 'fallo' si no.
final class MailerSmtp {
    public function enviar(string $a, string $mensaje): bool { return true; }
}
final class Pedido {
    public function confirmar(string $email): string {
        $mailer = new MailerSmtp();
        return $mailer->enviar($email, 'Pedido confirmado') ? 'enviado a ' . $email : 'fallo';
    }
}
