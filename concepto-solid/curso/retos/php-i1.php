<?php
// RETO PHP · I — RecursoWeb obliga a todos a implementar tres métodos, aunque no los usen.
// Divídela en tres interfaces pequeñas: RenderizableHtml (renderHtml(): string), ExportableCsv (exportarCsv(): string)
// y NotificableWebhook (enviarWebhook(): void). PieDePagina solo cumple RenderizableHtml; InformeVentas, RenderizableHtml y ExportableCsv.
// Crea también publicar(RenderizableHtml $r): string que devuelva $r->renderHtml().
interface RecursoWeb {
    public function renderHtml(): string;
    public function exportarCsv(): string;
    public function enviarWebhook(): void;
}
final class PieDePagina implements RecursoWeb {
    public function renderHtml(): string { return '<footer>Hecho con cariño</footer>'; }
    public function exportarCsv(): string { throw new LogicException('No aplica'); }
    public function enviarWebhook(): void { throw new LogicException('No aplica'); }
}
final class InformeVentas implements RecursoWeb {
    public function renderHtml(): string { return '<table></table>'; }
    public function exportarCsv(): string { return 'mes,total'; }
    public function enviarWebhook(): void { throw new LogicException('No aplica'); }
}
