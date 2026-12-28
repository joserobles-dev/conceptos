<?php
require_once defined('LAB_RETO') ? LAB_RETO : __DIR__ . '/../retos/php-v2.php';
return [
  'Existe AdaptadorMailer' => fn() => class_exists('AdaptadorMailer') ?: 'Crea class AdaptadorMailer implements Mailer.',
  'AdaptadorMailer implementa Mailer' => fn() => (class_exists('AdaptadorMailer') && (new AdaptadorMailer(new LibreriaCorreoExterna)) instanceof Mailer) ?: 'AdaptadorMailer debe implementar Mailer.',
  'AdaptadorMailer traduce enviar() a mandar()' => fn() => (class_exists('AdaptadorMailer') && (new AdaptadorMailer(new LibreriaCorreoExterna))->enviar('ana@bistro.es', 'Hola') === 'OK:ana@bistro.es:Hola') ?: 'enviar() debe llamar a mandar([destino => $para, cuerpo => $texto]).',
];
