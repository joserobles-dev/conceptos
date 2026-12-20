export const PRINCIPIOS = [
  {
    letra: "S",
    nombre: "Responsabilidad única (SRP)",
    resumen: "Cada archivo, clase o función cambia por un único motivo.",
    diagrama: {
      malo: [
        { rol: "Bloque único", texto: "Valida + calcula + pinta DOM / SQL" },
      ],
      bueno: [
        { rol: "Validación", texto: "Comprueba datos de entrada" },
        { rol: "Cálculo", texto: "Calcula el total sin UI ni BD" },
        { rol: "Vista", texto: "Pinta HTML/CSS o devuelve JSON" },
      ],
    },
    web: {
      malo: `// JS mezcla cálculo, estilo inline y DOM en un bloque
function cobrar(precio) {
  const total = precio * 1.21;
  const el = document.querySelector("#total");
  el.style.color = total > 100 ? "crimson" : "green";
  el.textContent = total.toFixed(2) + " €";
}`,
      bueno: `/* CSS controla la apariencia con data-estado */
#total[data-alto="true"] { color: crimson; }

// JS separa regla de negocio y actualización del DOM
const conIVA = (precio) => Math.round(precio * 121) / 100;
function pintarTotal(el, total) {
  el.dataset.alto = String(total > 100);
  el.textContent = \`\${total.toFixed(2)} €\`;
}`,
    },
    php: {
      malo: `<?php
class Pedido {
  public function guardarYEnviar(float $precio): void {
    $total = $precio * 1.21;
    file_put_contents('pedidos.log', "$total\\n", FILE_APPEND);
    mail('cliente@ejemplo.es', 'Pedido', "Total: $total");
  }
}`,
      bueno: `<?php
final class CalculadoraIVA {
  public function calcular(float $precio): float {
    return round($precio * 1.21, 2);
  }
}

final class NotificadorPedido {
  public function enviar(string $correo, float $total): void {
    mail($correo, 'Pedido', "Total: $total");
  }
}`,
    },
    nota: "Si cambia el tipo de IVA no tocas el CSS ni el envío de correos.",
  },
  {
    letra: "O",
    nombre: "Abierto / cerrado (OCP)",
    resumen: "Añades variantes nuevas sin editar la función que ya funciona.",
    diagrama: {
      malo: [
        { rol: "Cascada if/else", texto: "Se edita cada vez que nace un descuento" },
      ],
      bueno: [
        { rol: "Registro / Interfaz", texto: "Acepta nuevas reglas" },
        { rol: "Extensión", texto: "VIP, cupón o temporada en piezas aparte" },
      ],
    },
    web: {
      malo: `function descuento(tipo, importe) {
  if (tipo === "vip") return importe * 0.8;
  if (tipo === "socio") return importe * 0.9;
  return importe;
}`,
      bueno: `const reglas = new Map([
  ["vip", (n) => n * 0.8],
  ["socio", (n) => n * 0.9],
]);
// Para añadir "estudiante", basta reglas.set(...)
const aplicar = (tipo, importe) => (reglas.get(tipo) ?? ((n) => n))(importe);`,
    },
    php: {
      malo: `<?php
function descuento(string $tipo, float $importe): float {
  if ($tipo === 'vip') return $importe * 0.8;
  if ($tipo === 'socio') return $importe * 0.9;
  return $importe;
}`,
      bueno: `<?php
interface ReglaDescuento {
  public function aplicar(float $importe): float;
}

final class DescuentoVip implements ReglaDescuento {
  public function aplicar(float $importe): float {
    return $importe * 0.8;
  }
}`,
    },
    nota: "En CSS ocurre igual con clases modificadoras (.alerta--info, .alerta--error) sin reescribir .alerta.",
  },
  {
    letra: "L",
    nombre: "Sustitución de Liskov (LSP)",
    resumen: "Cualquier variante debe cumplir el mismo contrato sin sorpresas ni excepciones.",
    diagrama: {
      malo: [
        { rol: "Contrato roto", texto: "Una variante lanza error al guardar" },
      ],
      bueno: [
        { rol: "AlmacenLocal", texto: "leer() y guardar() funcionan igual" },
        { rol: "AlmacenMemoria", texto: "Intercambiable en pruebas y UI" },
      ],
    },
    web: {
      malo: `const soloLectura = {
  leer: (k) => sessionStorage.getItem(k),
  guardar: () => { throw new Error("No permitido"); },
};`,
      bueno: `const memoria = new Map();
const almacenMemoria = {
  leer: (k) => memoria.get(k) ?? null,
  guardar: (k, v) => { memoria.set(k, v); },
};`,
    },
    php: {
      malo: `<?php
class ArchivoSoloLectura extends Archivo {
  public function escribir(string $texto): void {
    throw new RuntimeException('Solo lectura');
  }
}`,
      bueno: `<?php
interface Lector {
  public function leer(): string;
}

interface Escritor {
  public function escribir(string $texto): void;
}`,
    },
    nota: "Si una implementación no puede escribir, no debe prometer el método escribir().",
  },
  {
    letra: "I",
    nombre: "Segregación de interfaces (ISP)",
    resumen: "Mejor contratos pequeños y concretos que uno gigante con huecos vacíos.",
    diagrama: {
      malo: [
        { rol: "Objeto gigante", texto: "Obliga a pasar opciones sin usar" },
      ],
      bueno: [
        { rol: "Exportable", texto: "Solo toTexto()" },
        { rol: "Imprimible", texto: "Solo vistaImpresion()" },
      ],
    },
    web: {
      malo: `function montarTarjeta(cfg) {
  // Exige pdf, audio, mapa y tema aunque sea una tarjeta simple
  return \`<article>\${cfg.titulo}</article>\`;
}`,
      bueno: `function montarTitulo({ titulo }) {
  return \`<h2>\${titulo}</h2>\`;
}
function montarAccion({ etiqueta, alPulsar }) {
  return Object.assign(document.createElement("button"), {
    textContent: etiqueta,
    onclick: alPulsar,
  });
}`,
    },
    php: {
      malo: `<?php
interface RecursoWeb {
  public function renderHtml(): string;
  public function exportarCsv(): string;
  public function enviarWebhook(): void;
}`,
      bueno: `<?php
interface RenderizableHtml {
  public function renderHtml(): string;
}

interface ExportableCsv {
  public function exportarCsv(): string;
}`,
    },
    nota: "En HTML ocurre algo parecido: un enlace navega (<a>) y una acción ejecuta (<button>).",
  },
  {
    letra: "D",
    nombre: "Inversión de dependencias (DIP)",
    resumen: "La lógica principal recibe una abstracción, no una librería o driver concreto.",
    diagrama: {
      malo: [
        { rol: "Lógica", texto: "Llama directo a fetch() o PDO MySQL" },
      ],
      bueno: [
        { rol: "Lógica", texto: "Pide cargar() al contrato recibido" },
        { rol: "Adaptador", texto: "fetch(), datos fijos o PDO inyectado" },
      ],
    },
    web: {
      malo: `async function mostrarPerfil() {
  const res = await fetch("/api/perfil");
  return res.json();
}`,
      bueno: `// La función no sabe si el origen es red, caché o mock
async function mostrarPerfil(repositorio) {
  return repositorio.obtenerPerfil();
}`,
    },
    php: {
      malo: `<?php
final class ServicioUsuarios {
  public function buscar(int $id): array {
    $pdo = new PDO('mysql:host=localhost;dbname=app', 'root', '');
    return $pdo->query("SELECT * FROM usuarios WHERE id = $id")->fetch();
  }
}`,
      bueno: `<?php
interface RepositorioUsuarios {
  public function buscar(int $id): array;
}

final class ServicioUsuarios {
  public function __construct(private RepositorioUsuarios $repo) {}
  public function perfil(int $id): array {
    return $this->repo->buscar($id);
  }
}`,
    },
    nota: "Puedes probar la interfaz y los servicios PHP sin levantar base de datos ni servidor remoto.",
  },
];
