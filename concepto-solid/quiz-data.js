export const RETOS_WEB = [
  {
    id: "web-srp",
    lenguaje: "HTML / CSS / JS",
    codigo: `function guardarUsuario(form) {
  const email = form.email.value.trim();
  if (!email.includes("@")) return alert("Email inválido");
  localStorage.setItem("email", email);
  document.querySelector("#estado").style.color = "green";
}`,
    respuesta: "S",
    motivo:
      "Una sola función valida el formulario, guarda en localStorage y cambia estilos del DOM.",
    arreglo:
      "Separa validarEmail(), guardarEmail() y pintarEstado(el, ok) usando atributos data-* en CSS.",
  },
  {
    id: "web-dip",
    lenguaje: "HTML / CSS / JS",
    codigo: `async function cargarFacturas() {
  const res = await fetch("https://mi-api.es");
  return res.json();
}`,
    respuesta: "D",
    motivo:
      "La función queda atada a fetch() y a una URL fija; no puedes probarla con datos en memoria.",
    arreglo:
      "Recibe un repositorio por parámetro: cargarFacturas(repo) y llama a repo.listar().",
  },
];

export const RETOS_PHP = [
  {
    id: "php-ocp",
    lenguaje: "PHP 8",
    codigo: `<?php
function costeEnvio(string $zona, float $peso): float {
  if ($zona === 'peninsula') return $peso * 4.5;
  if ($zona === 'baleares') return $peso * 8.0;
  if ($zona === 'canarias') return $peso * 12.0;
  return $peso * 15.0;
}`,
    respuesta: "O",
    motivo:
      "Cada nueva zona obliga a abrir y modificar costeEnvio() añadiendo otro if.",
    arreglo:
      "Define una interfaz TarifaEnvio e inyecta un mapa o colección de implementaciones por zona.",
  },
  {
    id: "php-lsp",
    lenguaje: "PHP 8",
    codigo: `<?php
class CacheArchivo {
  public function guardar(string $clave, string $valor): void {
    file_put_contents($clave, $valor);
  }
}

class CacheVolatil extends CacheArchivo {
  public function guardar(string $clave, string $valor): void {
    throw new RuntimeException('Esta caché no admite escritura');
  }
}`,
    respuesta: "L",
    motivo:
      "CacheVolatil hereda de CacheArchivo pero rompe la promesa de guardar() lanzando una excepción.",
    arreglo:
      "Divide lectura y escritura en interfaces separadas para no heredar métodos que no se cumplen.",
  },
  {
    id: "php-isp",
    lenguaje: "PHP 8",
    codigo: `<?php
interface ComponentePagina {
  public function renderHtml(): string;
  public function generarPdf(): string;
  public function enviarSms(): void;
}`,
    respuesta: "I",
    motivo:
      "Un pie de página HTML tendría que implementar generarPdf() y enviarSms() aunque no los use.",
    arreglo:
      "Crea interfaces pequeñas: RenderizableHtml, ExportablePdf y NotificableSms.",
  },
];
