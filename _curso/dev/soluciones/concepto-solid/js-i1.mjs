export function montarTitulo({ titulo }) {
  return `<h2>${titulo}</h2>`;
}

export function montarAccion({ etiqueta, alPulsar }) {
  return { textContent: etiqueta, onclick: alPulsar };
}

export function montarTarjeta(datos) {
  return `<article>${montarTitulo(datos)}</article>`;
}
