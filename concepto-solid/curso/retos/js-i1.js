// RETO JS · I — montarTarjeta exige pdf, audio y mapa aunque solo pinte un título. Pide solo lo que usa.
// Crea: montarTitulo({ titulo }) → "<h2>…</h2>"
//       montarAccion({ etiqueta, alPulsar }) → un <button> con ese texto y ese onclick
// montarTarjeta(cfg) debe devolver "<article>" + montarTitulo(cfg) + "</article>" y NO fallar si faltan pdf, audio o mapa.
export function montarTarjeta(cfg) {
  if (!cfg.pdf || !cfg.audio || !cfg.mapa) throw new Error("Faltan pdf, audio o mapa");
  return "<article><h2>" + cfg.titulo + "</h2></article>";
}
