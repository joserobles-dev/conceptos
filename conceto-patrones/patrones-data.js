export const PATRONES_DISENO = [
  {
    id: "strategy",
    familia: "diseno",
    titulo: "Strategy",
    resumen: "Intercambia algoritmos equivalentes en tiempo de ejecución sin cadenas if/else.",
    diagrama: {
      sin: [
        { rol: "Calculador", texto: "Mezcla reglas estándar, exprés y recogida en un bloque" },
      ],
      con: [
        { rol: "Contexto", texto: "Invoca estrategia(peso)" },
        { rol: "Estrategias", texto: "estandar, expres y recogida con la misma firma" },
      ],
    },
    web: {
      sin: `function envio(modo, peso) {
  if (modo === "expres") return 6 + peso * 2;
  if (modo === "recogida") return 0;
  return 3.9 + peso;
}`,
      con: `const tarifas = new Map([
  ["estandar", (peso) => 3.9 + peso],
  ["expres", (peso) => 6 + peso * 2],
  ["recogida", () => 0],
]);
const envio = (modo, peso) => (tarifas.get(modo) ?? tarifas.get("estandar"))(peso);`,
    },
    php: {
      sin: `<?php
function envio(string $modo, float $peso): float {
  if ($modo === 'expres') return 6 + $peso * 2;
  if ($modo === 'recogida') return 0.0;
  return 3.9 + $peso;
}`,
      con: `<?php
interface TarifaEnvio {
  public function calcular(float $peso): float;
}

final class EnvioExpres implements TarifaEnvio {
  public function calcular(float $peso): float {
    return 6 + $peso * 2;
  }
}`,
    },
    nota: "Strategy es la herramienta práctica más directa para cumplir OCP sin tocar código ya probado.",
  },
  {
    id: "adapter",
    familia: "diseno",
    titulo: "Adapter",
    resumen: "Traduce la respuesta de una API externa al formato estable que espera tu app.",
    diagrama: {
      sin: [
        { rol: "Vistas y dominio", texto: "Leen claves externas amount_cents y customer_mail" },
      ],
      con: [
        { rol: "API externa", texto: "Formato ajeno e inestable" },
        { rol: "Adaptador", texto: "Convierte a { importeEuros, correo }" },
      ],
    },
    web: {
      sin: `function pintarRecibo(raw) {
  return \`\${raw.customer_mail}: \${(raw.amount_cents / 100).toFixed(2)} €\`;
}`,
      con: `const adaptarRecibo = (raw) => ({
  correo: raw.customer_mail,
  importeEuros: raw.amount_cents / 100,
});
const pintarRecibo = ({ correo, importeEuros }) =>
  \`\${correo}: \${importeEuros.toFixed(2)} €\`;`,
    },
    php: {
      sin: `<?php
$euros = $respuestaProveedor['amount_cents'] / 100;`,
      con: `<?php
final class AdaptadorRecibo {
  /** @return array{correo: string, importeEuros: float} */
  public static function desdeProveedor(array $raw): array {
    return [
      'correo' => (string) $raw['customer_mail'],
      'importeEuros' => ((int) $raw['amount_cents']) / 100,
    ];
  }
}`,
    },
    nota: "Si el proveedor renombra un campo mañana, solo editas el adaptador en lugar de cada plantilla.",
  },
  {
  id: "observer",
  familia: "diseno",
  titulo: "Observer / CustomEvent",
  resumen: "Un cambio emite un aviso y cada módulo interesado reacciona sin acoplarse al emisor.",
  diagrama: {
    sin: [
      { rol: "Carrito", texto: "Llama a actualizarBadge(), recalcularEnvio() y mostrarAviso()" },
    ],
    con: [
      { rol: "Emisor", texto: "Lanza CustomEvent('carrito:cambio') o notifica oyentes" },
      { rol: "Suscriptores", texto: "Cabecera, resumen y analítica se actualizan por su cuenta" },
    ],
  },
  web: {
    sin: `function agregarProducto(item) {
  carrito.push(item);
  actualizarContadorCabecera(carrito.length);
  actualizarResumenLateral(carrito);
}`,
    con: `const bus = new EventTarget();

bus.addEventListener("carrito:cambio", (ev) => {
  contadorEl.textContent = String(ev.detail.totalItems);
});

function agregarProducto(item) {
  carrito.push(item);
  bus.dispatchEvent(new CustomEvent("carrito:cambio", {
    detail: { totalItems: carrito.length },
  }));
}`,
  },
  php: {
    sin: `<?php
function confirmarPedido(array $pedido): void {
  guardarEnBd($pedido);
  enviarCorreoCliente($pedido);
  descontarStock($pedido);
}`,
    con: `<?php
final class BusEventos {
  /** @var array<string, list<callable>> */
  private array $oyentes = [];

  public function escuchar(string $evento, callable $fn): void {
    $this->oyentes[$evento][] = $fn;
  }

  public function emitir(string $evento, mixed $carga): void {
    foreach ($this->oyentes[$evento] ?? [] as $fn) {
      $fn($carga);
    }
  }
}`,
  },
  nota: "En el navegador, EventTarget y CustomEvent ya vienen integrados y evitan escribir tu propio gestor de suscripciones.",
},
];

export const PATRONES_ARQ_HTTP = [
  {
    id: "repository",
    familia: "arquitectura",
    titulo: "Repository",
    resumen: "Aísla consultas SQL, archivos o fetch detrás de métodos con nombres de negocio.",
    diagrama: {
      sin: [
        { rol: "Controlador", texto: "Escribe SQL directo mezclado con cabeceras HTTP" },
      ],
      con: [
        { rol: "Caso de uso", texto: "Llama a listarActivos()" },
        { rol: "Repositorio", texto: "Implementa lectura en PDO, JSON o memoria" },
      ],
    },
    web: {
      sin: `const items = JSON.parse(localStorage.getItem("catalogo_v2") ?? "[]")
  .filter((x) => x.activo === 1);`,
      con: `function crearRepositorioCatalogo(storage = localStorage) {
  return {
    listarActivos: () =>
      JSON.parse(storage.getItem("catalogo_v2") ?? "[]")
        .filter((item) => item.activo === 1),
  };
}`,
    },
    php: {
      sin: `<?php
$filas = $pdo->query('SELECT id, nombre FROM productos WHERE activo = 1')->fetchAll();`,
      con: `<?php
interface RepositorioProductos {
  /** @return list<array{id: int, nombre: string}> */
  public function listarActivos(): array;
}`,
    },
    nota: "Permite cambiar el motor de almacenamiento o probar reglas con datos en memoria.",
  },
  {
    id: "prg",
    familia: "http",
    titulo: "Post / Redirect / Get (PRG)",
    resumen: "Tras procesar un formulario por POST, redirige con 303 a una URL GET.",
    diagrama: {
      sin: [
        { rol: "POST -> 200 HTML", texto: "Al recargar (F5), el navegador reenvía el pedido" },
      ],
      con: [
        { rol: "POST", texto: "Guarda el pedido" },
        { rol: "303 See Other", texto: "Redirige a /pedido?id=42" },
        { rol: "GET", texto: "Recargar solo vuelve a leer" },
      ],
    },
    web: {
      sin: `<form method="post" action="/pedidos">
  <button type="submit">Enviar pedido</button>
</form>`,
      con: `<!-- El formulario envía POST; el servidor responde 303 hacia una vista GET -->
<form method="post" action="/pedidos">
  <button type="submit">Enviar pedido</button>
</form>`,
    },
    php: {
      sin: `<?php
guardarPedido($_POST);
echo '<p>Pedido creado</p>';`,
      con: `<?php
$id = guardarPedido($_POST);
header("Location: /pedido.php?id={$id}", true, 303);
exit;`,
    },
    nota: "El código HTTP 303 garantiza que la redirección se haga siempre con GET.",
  },
  {
    id: "idempotency",
    familia: "http",
    titulo: "Idempotency-Key",
    resumen: "Una clave única por intención evita duplicar cobros cuando un POST se reintenta.",
    diagrama: {
      sin: [
        { rol: "2 intentos POST", texto: "Crean 2 pedidos distintos por un corte de red" },
      ],
      con: [
        { rol: "Cabecera Idempotency-Key", texto: "Identifica la operación" },
        { rol: "Almacén de claves", texto: "Devuelve el resultado ya guardado" },
      ],
    },
    web: {
      sin: `await fetch("./api/pedidos.php", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ importe: 29.9 }),
});`,
      con: `const clave = crypto.randomUUID();
await fetch("./api/pedidos.php", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Idempotency-Key": clave,
  },
  body: JSON.stringify({ importe: 29.9 }),
});`,
    },
    php: {
      sin: `<?php
$pedido = crearPedido($importe);`,
      con: `<?php
$clave = $_SERVER['HTTP_IDEMPOTENCY_KEY'] ?? '';
if (isset($guardados[$clave])) {
  echo json_encode($guardados[$clave] + ['repetido' => true]);
  exit;
}`,
    },
    nota: "Es el complemento natural de PRG cuando la petición sale por fetch() en lugar de navegación clásica.",
  },
  // Añadir al final de PATRONES_DISENO

// Añadir al final de PATRONES_ARQ_HTTP
{
  id: "decorator",
  familia: "arquitectura",
  titulo: "Decorator / Middleware",
  resumen: "Envuelve una operación con pasos transversales (registro, caché, autenticación) sin tocar su núcleo.",
  diagrama: {
    sin: [
      { rol: "Controlador", texto: "Mezcla medición de tiempo, control de sesión y regla de negocio" },
    ],
    con: [
      { rol: "Envoltura", texto: "Mide tiempo o valida acceso antes y después" },
      { rol: "Núcleo", texto: "Ejecuta solo la tarea principal" },
    ],
  },
  web: {
    sin: `async function pedirPedidos() {
  const inicio = performance.now();
  const res = await fetch("./api/pedidos.php");
  console.info("ms:", Math.round(performance.now() - inicio));
  return res.json();
}`,
    con: `const conMedicion = (fn) => async (...args) => {
  const inicio = performance.now();
  try {
    return await fn(...args);
  } finally {
    console.info("ms:", Math.round(performance.now() - inicio));
  }
};

const pedirPedidos = conMedicion(() =>
  fetch("./api/pedidos.php").then((r) => r.json())
);`,
  },
  php: {
    sin: `<?php
function listarPedidos(): array {
  $inicio = hrtime(true);
  $datos = consultarPedidos();
  error_log('ns=' . (hrtime(true) - $inicio));
  return $datos;
}`,
    con: `<?php
/**
 * @param callable(array): array $siguiente
 * @return callable(array): array
 */
function conCabeceraTiempo(callable $siguiente): callable {
  return static function (array $peticion) use ($siguiente): array {
    $inicio = hrtime(true);
    $respuesta = $siguiente($peticion);
    $respuesta['ms'] = round((hrtime(true) - $inicio) / 1_000_000, 2);
    return $respuesta;
  };
}`,
  },
  nota: "Puedes apilar o quitar capas (caché, límites de uso, trazas) manteniendo intacta la función envuelta.",
},
{
  id: "outbox",
  familia: "http",
  titulo: "Transactional Outbox",
  resumen: "Guarda el cambio de negocio y el evento pendiente en la misma transacción antes de avisar a servicios externos.",
  diagrama: {
    sin: [
      { rol: "BD + Cola", texto: "Confirma el pedido en SQL, pero falla el envío al broker y se pierde el aviso" },
    ],
    con: [
      { rol: "Transacción única", texto: "Inserta en pedidos y en outbox_eventos a la vez" },
      { rol: "Proceso lector", texto: "Publica pendientes y los marca como enviados" },
    ],
  },
  web: {
    sin: `await fetch("./api/pedidos.php", { method: "POST", body: JSON.stringify(pedido) });
// Si se cierra la pestaña aquí, el aviso secundario nunca sale
await fetch("./api/analitica.php", { method: "POST", body: JSON.stringify(pedido) });`,
    con: `// El cliente envía una sola operación atómica al servidor;
// PHP registra pedido y evento pendiente juntos
await fetch("./api/pedidos.php", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ ...pedido, emitirEvento: "pedido.creado" }),
});`,
  },
  php: {
    sin: `<?php
$pdo->prepare('INSERT INTO pedidos (total) VALUES (?)')->execute([$total]);
// Si cae la red aquí, el pedido existe pero nadie envía el correo
enviarEventoExterno('pedido.creado', $total);`,
    con: `<?php
$pdo->beginTransaction();
$pdo->prepare('INSERT INTO pedidos (total) VALUES (?)')->execute([$total]);
$pdo->prepare(
  'INSERT INTO outbox_eventos (tipo, carga_json) VALUES (?, ?)'
)->execute([
  'pedido.creado',
  json_encode(['total' => $total], JSON_THROW_ON_ERROR),
]);
$pdo->commit();`,
  },
  nota: "Como el proceso lector puede reintentar un evento tras un corte, el consumidor debe ser idempotente.",
},


];
