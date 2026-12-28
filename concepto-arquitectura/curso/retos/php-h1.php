<?php
// RETO PHP · Hexagonal — altaUsuario guarda en un archivo y envía el correo directamente.
// Crea los puertos: interface RepositorioUsuarios { existe(string $email): bool; guardar(string $email): void; }
//                   interface Notificador { avisar(string $email): void; }
// y el caso de uso AltaUsuario (constructor: RepositorioUsuarios, Notificador) con ejecutar(string $email): string
//   → 'ya existe' si el email ya está; si no, lo guarda, avisa y devuelve 'alta: ' . $email.
function altaUsuario(string $email): string {
    $f = sys_get_temp_dir() . '/usuarios.txt';
    $lista = is_file($f) ? file($f, FILE_IGNORE_NEW_LINES) : [];
    if (in_array($email, $lista, true)) { return 'ya existe'; }
    file_put_contents($f, $email . PHP_EOL, FILE_APPEND);
    mail($email, 'Bienvenida', 'Hola');
    return 'alta: ' . $email;
}
