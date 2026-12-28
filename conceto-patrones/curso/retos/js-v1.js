// RETO JS · Observer — El pedido avisa a mano a tres módulos y cada aviso nuevo obliga a editar guardarPedido.
// Crea y exporta crearEmisor() → { suscribir(f), emitir(dato), desuscribir(f) }.
// emitir(dato) llama a todas las funciones suscritas con ese dato; desuscribir(f) deja de avisar a f. Sin suscriptores no falla.
export function guardarPedido(pedido, avisos) {
  avisos.correo(pedido);
  avisos.almacen(pedido);
  avisos.facturas(pedido);
}
