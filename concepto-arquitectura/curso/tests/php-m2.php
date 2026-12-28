<?php
require_once defined('LAB_RETO') ? LAB_RETO : __DIR__ . '/../retos/php-m2.php';
$prop = (new ReflectionClass('PedidosModulo'))->getProperty('pedidos');
return [
  'PedidosModulo oculta $pedidos como privado' => fn() => $prop->isPrivate() ?: 'La propiedad $pedidos debe ser private en PedidosModulo.',
  'PedidosModulo expone totalDe()' => fn() => method_exists('PedidosModulo', 'totalDe') ?: 'Añade public function totalDe(int $id): ?float en PedidosModulo.',
  'totalDe devuelve el total o null' => fn() => ((new PedidosModulo)->totalDe(1) === 25.0 && (new PedidosModulo)->totalDe(99) === null) ?: 'totalDe(1) = 25.0 y totalDe(99) = null.',
  'FacturacionModulo usa totalDe()' => fn() => ((new FacturacionModulo(new PedidosModulo))->emitirFactura(2) === 'Factura: 40 €' && (new FacturacionModulo(new PedidosModulo))->emitirFactura(99) === 'No existe') ?: 'Debe devolver "Factura: 40 €" o "No existe".',
];
