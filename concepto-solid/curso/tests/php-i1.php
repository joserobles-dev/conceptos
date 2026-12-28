<?php
require_once defined('LAB_RETO') ? LAB_RETO : __DIR__ . '/../retos/php-i1.php';
return [
  'Existe RenderizableHtml' => fn() => interface_exists('RenderizableHtml') ?: 'Crea interface RenderizableHtml.',
  'Existe ExportableCsv' => fn() => interface_exists('ExportableCsv') ?: 'Crea interface ExportableCsv.',
  'Existe NotificableWebhook' => fn() => interface_exists('NotificableWebhook') ?: 'Crea interface NotificableWebhook.',
  'PieDePagina solo es renderizable' => fn() => (((new PieDePagina) instanceof RenderizableHtml) && !((new PieDePagina) instanceof ExportableCsv) && !((new PieDePagina) instanceof NotificableWebhook)) ?: 'PieDePagina implementa únicamente RenderizableHtml.',
  'PieDePagina no tiene métodos vacíos' => fn() => (!method_exists('PieDePagina', 'exportarCsv') && !method_exists('PieDePagina', 'enviarWebhook')) ?: 'Quita exportarCsv() y enviarWebhook() de PieDePagina.',
  'InformeVentas renderiza y exporta' => fn() => (((new InformeVentas) instanceof RenderizableHtml) && ((new InformeVentas) instanceof ExportableCsv) && !method_exists('InformeVentas', 'enviarWebhook')) ?: 'InformeVentas implementa RenderizableHtml y ExportableCsv, sin enviarWebhook().',
  'publicar() acepta cualquier RenderizableHtml' => fn() => publicar(new PieDePagina) === '<footer>Hecho con cariño</footer>' ?: 'publicar(RenderizableHtml $r): string devuelve $r->renderHtml().',
];
