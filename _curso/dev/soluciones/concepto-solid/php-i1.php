<?php
interface RenderizableHtml {
    public function renderHtml(): string;
}
interface ExportableCsv {
    public function exportarCsv(): string;
}
interface NotificableWebhook {
    public function enviarWebhook(): void;
}

final class PieDePagina implements RenderizableHtml {
    public function renderHtml(): string { return '<footer>Hecho con cariño</footer>'; }
}

final class InformeVentas implements RenderizableHtml, ExportableCsv {
    public function renderHtml(): string { return '<table></table>'; }
    public function exportarCsv(): string { return "id,total\n"; }
}

function publicar(RenderizableHtml $r): string {
    return $r->renderHtml();
}
