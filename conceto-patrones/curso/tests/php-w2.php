<?php
require_once defined('LAB_RETO') ? LAB_RETO : __DIR__ . '/../retos/php-w2.php';
return [
  'Existe manejarFormulario()' => fn() => function_exists('manejarFormulario') ?: 'Mantén manejarFormulario().',
  'POST guarda y redirige con 303 a /pedido/ok' => function () {
      $guardado = null;
      $res = manejarFormulario('POST', ['plato' => 'Paella'], function ($d) use (&$guardado) { $guardado = $d; });
      return ($guardado === ['plato' => 'Paella'] && ($res['status'] ?? null) === 303 && ($res['location'] ?? null) === '/pedido/ok') ?: 'En POST debe guardar los datos y devolver status 303 con location /pedido/ok.';
  },
  'GET devuelve 200 sin volver a guardar' => function () {
      $llamado = false;
      $res = manejarFormulario('GET', [], function () use (&$llamado) { $llamado = true; });
      return (!$llamado && ($res['status'] ?? null) === 200 && isset($res['html'])) ?: 'En GET no debe llamar a $guardar y debe devolver status 200 con html.';
  },
];
