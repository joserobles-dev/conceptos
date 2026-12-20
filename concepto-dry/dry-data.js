export const CONCEPTOS_DRY = [
  {
    id: "fuente",
    titulo: "Fuente única de verdad",
    resumen: "Define cada constante o tasa en un solo sitio y derívala en el resto.",
    diagrama: {
      wet: [
        { rol: "Carrito", texto: "Escribe 0.21 a mano" },
        { rol: "Factura PDF", texto: "Escribe 0.21 a mano" },
        { rol: "Resumen email", texto: "Olvida actualizar 0.21" },
      ],
      dry: [
        { rol: "Regla única", texto: "IVA_GENERAL = 0.21" },
        { rol: "Consumidores", texto: "Carrito, factura y correo leen la misma regla" },
      ],
    },
    web: {
      wet: `const totalCarrito = (base) => base * 1.21;
const totalFactura = (base) => base * 1.21;`,
      dry: `const IVA_POR_TIPO = new Map([
  ["general", 0.21],
  ["reducido", 0.1],
  ["superreducido", 0.04],
]);

const calcularTotal = (base, tipo = "general") =>
  Math.round(base * (1 + (IVA_POR_TIPO.get(tipo) ?? 0.21)) * 100) / 100;`,
    },
    php: {
      wet: `<?php
$carrito = $base * 1.21;
$factura = $base * 1.21;`,
      dry: `<?php
final class TarifasIVA {
  public const TIPOS = [
    'general' => 0.21,
    'reducido' => 0.10,
    'superreducido' => 0.04,
  ];
}`,
    },
    nota: "Si mañana cambia un tipo impositivo, solo editas una definición y no buscas números sueltos por todo el proyecto.",
  },
  {
    id: "tokens",
    titulo: "Tokens visuales y atributos",
    resumen: "En HTML y CSS, DRY se consigue con variables CSS y atributos semánticos.",
    diagrama: {
      wet: [
        { rol: "Botón", texto: "Repite #dc2626 en 6 selectores" },
        { rol: "Alerta", texto: "Copia #dc2626 y borde a mano" },
      ],
      dry: [
        { rol: "Custom property", texto: "--peligro: #dc2626 en :root" },
        { rol: "Componentes", texto: "Consumen var(--peligro)" },
      ],
    },
    web: {
      wet: `.boton-borrar { color: #dc2626; border: 1px solid #dc2626; }
.texto-error { color: #dc2626; }
.badge-fallo { background: #dc2626; color: #fff; }`,
      dry: `:root { --peligro: #dc2626; }
[data-peligro] { color: var(--peligro); border-color: var(--peligro); }`,
    },
    php: {
      wet: `<?php
echo '<p style="color:#dc2626">Email inválido</p>';
echo '<p style="color:#dc2626">Clave corta</p>';`,
      dry: `<?php
function mensajeError(string $texto): string {
  $seguro = htmlspecialchars($texto, ENT_QUOTES, 'UTF-8');
  return "<p class=\\"nota\\" data-peligro>{$seguro}</p>";
}`,
    },
    nota: "El escape HTML en un único helper además evita olvidar htmlspecialchars() en una plantilla.",
  },
  {
    id: "validacion",
    titulo: "Validación entre cliente y servidor",
    resumen: "Publica las restricciones desde PHP para que HTML/JS no las copie a ciegas.",
    diagrama: {
      wet: [
        { rol: "HTML", texto: "minlength='8' escrito a mano" },
        { rol: "PHP", texto: "strlen($clave) < 10 en servidor" },
      ],
      dry: [
        { rol: "Contrato PHP", texto: "Expone reglas JSON" },
        { rol: "Formulario JS", texto: "Aplica min/max recibidos" },
      ],
    },
    web: {
      wet: `// Si el servidor cambia el mínimo, el cliente queda desfasado
if (clave.length < 8) mostrarError("Mínimo 8 caracteres");`,
      dry: `function aplicarReglas(input, reglas) {
  input.minLength = reglas.claveMin;
  input.maxLength = reglas.claveMax;
}`,
    },
    php: {
      wet: `<?php
if (strlen($clave) < 10) {
  $errores[] = 'Mínimo 10 caracteres';
}`,
      dry: `<?php
const REGLAS_CLAVE = ['claveMin' => 10, 'claveMax' => 128];
$valida = mb_strlen($clave) >= REGLAS_CLAVE['claveMin']
  && mb_strlen($clave) <= REGLAS_CLAVE['claveMax'];`,
    },
    nota: "El servidor sigue validando siempre por seguridad; compartir los límites evita mensajes contradictorios.",
  },
  {
    id: "accidental",
    titulo: "Cuándo NO aplicar DRY",
    resumen: "Dos bloques iguales hoy pero con dueños distintos no deben acoplarse.",
    diagrama: {
      wet: [
        { rol: "Función única", texto: "Mezcla pedido de cliente y nómina con banderas" },
      ],
      dry: [
        { rol: "Pedido", texto: "Regla comercial propia" },
        { rol: "Nómina", texto: "Regla laboral propia" },
      ],
    },
    web: {
      wet: `// Mala abstracción llena de booleanos
function formatearImporte(n, esNomina, conRetencion) {
  return esNomina ? (conRetencion ? n * 0.85 : n) : n * 1.21;
}`,
      dry: `// Dos funciones claras: coinciden en multiplicar, no en negocio
const totalVenta = (base) => Math.round(base * 121) / 100;
const netoNomina = (bruto, irpf) => Math.round(bruto * (1 - irpf) * 100) / 100;`,
    },
    php: {
      wet: `<?php
function calcularLinea(float $importe, bool $esFiscal): float {
  return $esFiscal ? $importe * 0.85 : $importe * 1.21;
}`,
      dry: `<?php
function totalVenta(float $base): float {
  return round($base * 1.21, 2);
}

function netoNomina(float $bruto, float $irpf): float {
  return round($bruto * (1 - $irpf), 2);
}`,
    },
    nota: "Duplicar tres líneas es más barato que mantener una función llena de parámetros booleanos.",
  },
];
