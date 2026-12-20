export const CONCEPTOS_KY = [
  {
    id: "kiss-nativo",
    titulo: "KISS · Plataforma nativa",
    resumen: "Usa primero lo que HTML, CSS, JS y PHP ya resuelven sin código extra.",
    diagrama: {
      complejo: [
        { rol: "Estado manual", texto: "Listeners de clic, Escape, foco y clases CSS" },
        { rol: "Superposición", texto: "z-index encadenados y bloqueo de scroll" },
      ],
      simple: [
        { rol: "HTML nativo", texto: "<details> o <dialog> gestionan apertura y teclado" },
      ],
    },
    web: {
      complejo: `const btn = document.querySelector("#abrir");
const caja = document.querySelector("#ayuda");
btn.addEventListener("click", () => {
  const abierta = caja.getAttribute("data-abierta") === "true";
  caja.setAttribute("data-abierta", String(!abierta));
  caja.hidden = abierta;
});`,
      simple: `<details>
  <summary>Ver condiciones de envío</summary>
  <p>Gratis a partir de 50 € en península.</p>
</details>`,
    },
    php: {
      complejo: `<?php
function esCorreoValido(string $correo): bool {
  return preg_match('/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$/', $correo) === 1;
}`,
      simple: `<?php
function esCorreoValido(string $correo): bool {
  return filter_var($correo, FILTER_VALIDATE_EMAIL) !== false;
}`,
    },
    nota: "Menos código propio significa menos casos borde que mantener cuando cambia el navegador o PHP.",
  },
  {
    id: "kiss-flujo",
    titulo: "KISS · Retorno temprano",
    resumen: "Aplana condicionales anidados devolviendo el resultado en cuanto se cumple la regla.",
    diagrama: {
      complejo: [
        { rol: "Pirámide if/else", texto: "4 niveles de sangría para leer un descuento" },
      ],
      simple: [
        { rol: "Guardas", texto: "Cada caso sale en una línea plana" },
      ],
    },
    web: {
      complejo: `function envio(subtotal, socio) {
  let coste = 4.95;
  if (!socio) {
    if (subtotal >= 50) {
      coste = 0;
    }
  } else {
    coste = 0;
  }
  return coste;
}`,
      simple: `function envio(subtotal, socio) {
  if (socio || subtotal >= 50) return 0;
  return 4.95;
}`,
    },
    php: {
      complejo: `<?php
function etiquetaStock(int $unidades): string {
  $texto = 'Disponible';
  if ($unidades <= 0) {
    $texto = 'Agotado';
  } else {
    if ($unidades < 5) {
      $texto = 'Últimas unidades';
    }
  }
  return $texto;
}`,
      simple: `<?php
function etiquetaStock(int $unidades): string {
  if ($unidades <= 0) return 'Agotado';
  if ($unidades < 5) return 'Últimas unidades';
  return 'Disponible';
}`,
    },
    nota: "El flujo se lee de arriba abajo sin guardar variables temporales que cambian varias veces.",
  },
  {
    id: "yagni-capas",
    titulo: "YAGNI · Sin capas para «por si acaso»",
    resumen: "No construyas sistemas de plugins, colas o multimoneda antes de tener el segundo caso real.",
    diagrama: {
      complejo: [
        { rol: "Factory", texto: "Crea estrategias por país y divisa" },
        { rol: "Registry", texto: "Registra plugins que nadie ha pedido" },
        { rol: "DTO + Mapper", texto: "Copia 2 campos entre 4 archivos" },
      ],
      simple: [
        { rol: "Función directa", texto: "Calcula el envío en euros que pide el requisito" },
      ],
    },
    web: {
      complejo: `class FormateadorFabrica {
  constructor() { this.motores = new Map(); }
  registrar(idioma, fn) { this.motores.set(idioma, fn); }
  ejecutar(idioma, n) { return this.motores.get(idioma)(n); }
}`,
      simple: `const formatoEUR = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});`,
    },
    php: {
      complejo: `<?php
interface MotorTarifaInterface { public function calcular(float $n): float; }
final class RegistroMotoresTarifa {
  /** @param array<string, MotorTarifaInterface> $motores */
  public function __construct(private array $motores = []) {}
}`,
      simple: `<?php
function costeEnvio(float $subtotal): float {
  return $subtotal >= 50.0 ? 0.0 : 4.95;
}`,
    },
    nota: "Cuando llegue de verdad un segundo país o tarifa, refactorizar una función de 3 líneas lleva minutos.",
  },
  {
    id: "yagni-campos",
    titulo: "YAGNI · Opciones y configuración",
    resumen: "Cada parámetro especulativo añade pruebas, documentación y ramas muertas.",
    diagrama: {
      complejo: [
        { rol: "Firma inflada", texto: "7 parámetros opcionales sin ningún llamador" },
      ],
      simple: [
        { rol: "Firma exacta", texto: "Solo los datos que se usan hoy" },
      ],
    },
    web: {
      complejo: `function crearAviso(texto, { sonido = false, vibrar = false, gps = false } = {}) {
  return Object.assign(document.createElement("p"), { textContent: texto });
}`,
      simple: `function crearAviso(texto) {
  return Object.assign(document.createElement("p"), { textContent: texto });
}`,
    },
    php: {
      complejo: `<?php
function guardarNota(
  string $texto,
  bool $cifrarEnHsm = false,
  ?string $replicaRegion = null
): void {
  file_put_contents('notas.txt', $texto . PHP_EOL, FILE_APPEND);
}`,
      simple: `<?php
function guardarNota(string $texto): void {
  file_put_contents('notas.txt', $texto . PHP_EOL, FILE_APPEND);
}`,
    },
    nota: "Los parámetros que no hacen nada engañan a quien lee la llamada porque parecen activos.",
  },
];
