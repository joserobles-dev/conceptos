export const ARQ_MONOLITO = [
  {
    id: "monolito-capas",
    titulo: "Monolito por capas",
    resumen: "Una sola app desplegable dividida horizontalmente en presentación, lógica y datos.",
    diagrama: {
      acoplado: [
        { rol: "Vista / Controlador", texto: "Ejecuta SQL y decide reglas en el mismo archivo" },
      ],
      limpio: [
        { rol: "Presentación", texto: "Lee HTTP o eventos DOM" },
        { rol: "Aplicación", texto: "Coordina el flujo" },
        { rol: "Datos", texto: "Consulta SQL o almacenamiento" },
      ],
    },
    web: {
      acoplado: `// Todo vive junto en el manejador del botón
btn.onclick = async () => {
  const filas = JSON.parse(localStorage.getItem("tareas") ?? "[]");
  filas.push({ texto: input.value, hecha: false });
  localStorage.setItem("tareas", JSON.stringify(filas));
  lista.innerHTML = filas.map((t) => \`<li>\${t.texto}</li>\`).join("");
};`,
      limpio: `// Capas horizontales dentro de una sola app
const datos = { leer: () => JSON.parse(localStorage.getItem("tareas") ?? "[]") };
const servicio = { listar: () => datos.leer() };
const vista = { pintar: (el, items) => el.replaceChildren(...items.map(crearLi)) };`,
    },
    php: {
      acoplado: `<?php
$filas = $pdo->query('SELECT titulo FROM tareas')->fetchAll();
foreach ($filas as $fila) {
  echo '<p>' . htmlspecialchars($fila['titulo']) . '</p>';
}`,
      limpio: `<?php
final class TareaRepositorio {
  public function __construct(private PDO $pdo) {}
  public function listar(): array {
    return $this->pdo->query('SELECT titulo FROM tareas')->fetchAll();
  }
}`,
    },
    nota: "Es el punto de partida más rentable para equipos pequeños: un solo despliegue y cero llamadas de red internas.",
  },
  {
    id: "monolito-modular",
    titulo: "Monolito modular",
    resumen: "Un solo despliegue, pero partido por módulos de negocio con fronteras públicas claras.",
    diagrama: {
      acoplado: [
        { rol: "Carpetas técnicas", texto: "controllers/, models/ y views/ mezclando pedidos, stock y cobros" },
      ],
      limpio: [
        { rol: "Módulo Pedidos", texto: "Expone solo PedidosApi" },
        { rol: "Módulo Stock", texto: "Mantiene sus tablas y reglas internas privadas" },
      ],
    },
    web: {
      acoplado: `// Un módulo importa detalles internos de otro módulo
import { cacheInterna } from "../stock/estado-privado.js";`,
      limpio: `// Cada carpeta expone un único punto de entrada público (index.js)
import { hayUnidades } from "../stock/index.js";`,
    },
    php: {
      acoplado: `<?php
// Pedidos consulta directamente la tabla interna del módulo Stock
$pdo->exec('UPDATE stock_lotes SET cantidad = cantidad - 1 WHERE id = 5');`,
      limpio: `<?php
// Pedidos solo habla con el contrato público del módulo Stock
$this->stockPublico->reservarUnidad(productoId: 5);`,
    },
    nota: "Aporta casi todo el orden de separar dominios sin pagar el coste operativo de microservicios.",
  },
];

export const ARQ_CENTRICAS = [
  {
    id: "hexagonal",
    titulo: "Hexagonal (Puertos y Adaptadores)",
    resumen: "El núcleo define puertos (interfaces); HTTP, CLI, SQL o archivos son adaptadores enchufables.",
    diagrama: {
      acoplado: [
        { rol: "Caso de uso", texto: "Depende directo de $_POST y file_put_contents()" },
      ],
      limpio: [
        { rol: "Adaptador entrada", texto: "HTTP / formulario / CLI" },
        { rol: "Núcleo + Puertos", texto: "RegistrarReserva + RepositorioReservas" },
        { rol: "Adaptador salida", texto: "Memoria, JSON o SQL" },
      ],
    },
    web: {
      acoplado: `async function reservar(sala) {
  const res = await fetch("/api/reservas", {
    method: "POST",
    body: JSON.stringify({ sala }),
  });
  return res.json();
}`,
      limpio: `// Puerto recibido por parámetro: sirve con fetch o en memoria
function crearCasoReservar(puertoReservas) {
  return (sala) => puertoReservas.guardar({ sala: sala.trim() });
}`,
    },
    php: {
      acoplado: `<?php
final class RegistrarReserva {
  public function ejecutar(string $sala): void {
    file_put_contents('reservas.json', json_encode(['sala' => $sala]));
  }
}`,
      limpio: `<?php
interface RepositorioReservas {
  public function guardar(string $sala): array;
}

final class RegistrarReserva {
  public function __construct(private RepositorioReservas $puerto) {}
  public function ejecutar(string $sala): array {
    return $this->puerto->guardar(trim($sala));
  }
}`,
    },
    nota: "No hace falta tener dos bases de datos hoy: basta aislar el núcleo para probarlo sin red ni disco.",
  },
  {
    id: "onion",
    titulo: "Arquitectura Onion",
    resumen: "Organiza el proyecto en anillos concéntricos donde toda flecha apunta hacia el dominio central.",
    diagrama: {
      acoplado: [
        { rol: "Entidad de dominio", texto: "Importa clases del framework HTTP o del ORM" },
      ],
      limpio: [
        { rol: "Anillo exterior", texto: "Infraestructura, UI, HTTP y SQL" },
        { rol: "Anillo medio", texto: "Servicios de aplicación e interfaces" },
        { rol: "Centro", texto: "Entidades y reglas puras del negocio" },
      ],
    },
    web: {
      acoplado: `class Reserva {
  constructor(inputDom) {
    this.sala = inputDom.value;
  }
}`,
      limpio: `// Anillo central puro: no conoce document, window ni fetch
class Reserva {
  constructor(sala) {
    const limpia = sala.trim();
    if (limpia === "") throw new Error("Sala obligatoria");
    this.sala = limpia;
  }
}`,
    },
    php: {
      acoplado: `<?php
final class Reserva {
  public static function desdeRequest(): self {
    return new self((string) ($_POST['sala'] ?? ''));
  }
}`,
      limpio: `<?php
final readonly class Reserva {
  public string $sala;
  public function __construct(string $sala) {
    $limpia = trim($sala);
    if ($limpia === '') {
      throw new InvalidArgumentException('Sala obligatoria');
    }
    $this->sala = $limpia;
  }
}`,
    },
    nota: "Hexagonal y Onion comparten la misma regla de dependencia hacia dentro; Onion pone más énfasis en modelar el centro con entidades puras.",
  },
];
