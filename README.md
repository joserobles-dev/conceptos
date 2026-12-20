# Conceptos de ingeniería web (HTML/CSS/JS y PHP 8)

Portal raíz y cinco aplicaciones interactivas en **Vanilla JS compatible con ECMA-262 (17.ª edición, junio de 2026)**, sin bundlers ni frameworks, acompañadas de endpoints reales en **PHP 8** y pruebas interactivas.

## Estructura de carpetas

```text
conceptos/
├── index.html
├── styles.css
├── portal.js
├── README.md
├── LICENSE
├── .gitignore
├── concepto-solid/
│   └── api/
│       ├── contratos.php
│       ├── adaptadores.php
│       └── solid.php
├── concepto-dry/
│   └── api/
│       ├── reglas.php
│       └── dry.php
├── concepto-kiss-yagni/
│   └── api/
│       └── presupuesto.php
├── conceto-patrones/
│   └── api/
│       └── pedidos.php
└── concepto-arquitectura/
    └── api/
        ├── dominio.php
        ├── adaptadores.php
        └── arquitectura.php
```

> Nota: la carpeta `conceto-patrones/` conserva ese nombre exacto para coincidir con la ruta enlazada desde `portal.js`.

## Aplicaciones incluidas

| Orden | Carpeta | Contenido principal | Endpoint PHP |
| --- | --- | --- | --- |
| 1 | `concepto-solid/` | Principios SRP, OCP, LSP, ISP y DIP con laboratorio de pasarelas | `api/solid.php` |
| 2 | `concepto-dry/` | Fuente única de verdad frente a duplicación accidental | `api/dry.php` |
| 3 | `concepto-kiss-yagni/` | Plataforma nativa, retorno temprano y eliminación de capas especulativas | `api/presupuesto.php` |
| 4 | `conceto-patrones/` | Strategy, Adapter, Observer, Decorator, Repository, PRG, Idempotency-Key y Outbox | `api/pedidos.php` |
| 5 | `concepto-arquitectura/` | Monolito por capas, monolito modular, Hexagonal y Onion | `api/arquitectura.php` |

## Puesta en marcha en local

Los módulos ES (`<script type="module">`), el `await` de nivel superior y los endpoints `.php` requieren servirse mediante HTTP con PHP instalado (por ejemplo, desde XAMPP o el servidor integrado de PHP):

```bash
cd conceptos
php -S localhost:8080
```

Después abre `http://localhost:8080` en el navegador.

## Resumen de endpoints PHP

- **`concepto-solid/api/solid.php`**: `GET ?accion=ejemplos` devuelve el catálogo de principios y adaptadores; `POST ?accion=validar-dip` valida un cobro con `{"adaptador": "bizum" | "tarjeta", "importe": 42.5}`.
- **`concepto-dry/api/dry.php`**: `GET ?accion=reglas` expone `ReglasFiscales::TIPOS_IVA`; `POST ?accion=calcular` calcula el total con `{"base": 100, "tipo": "general"}`.
- **`concepto-kiss-yagni/api/presupuesto.php`**: `POST` con `{"subtotal": 38}` devuelve subtotal, envío y total en euros.
- **`conceto-patrones/api/pedidos.php`**: `POST` con cabecera `Idempotency-Key` y cuerpo `{"importe": 29.9}`; devuelve `HTTP 201` la primera vez y `HTTP 200` con `"repetido": true` al reintentar con la misma clave.
- **`concepto-arquitectura/api/arquitectura.php`**: `POST` con `{"adaptador": "memoria" | "archivo", "sala": "Aula Norte"}` ejecuta `RegistrarReserva` cambiando solo el adaptador de salida.

## Novedades de ECMA-262 (17.ª edición, junio de 2026) usadas

Cada aplicación incluye comprobaciones en tiempo de ejecución con respaldo automático para navegadores que aún no implementen alguna API:

- `Iterator.concat()` para unir colecciones y secuencias de retos.
- `Map.prototype.getOrInsertComputed()` para cachear tarjetas y nodos del diagrama.
- `Array.fromAsync()` para consumir iterables asíncronos.
- `Math.sumPrecise()` para calcular marcadores de aciertos sin errores acumulados.
- `Uint8Array.prototype.toBase64()` para exportar fichas en Base64.
- `Error.isError()` para distinguir errores de forma segura en bloques `catch`.

## Hoja de estilos compartida

Las cinco subaplicaciones pueden apuntar directamente al CSS común del portal sustituyendo su enlace local por:

```html
<link rel="stylesheet" href="../styles.css">
```

Y añadir en la cabecera un enlace de vuelta al índice:

```html
<a class="enlace-volver" href="../">← Volver a Conceptos</a>
```

## Licencia

Distribuido bajo licencia MIT. Consulta el archivo `LICENSE` para más detalles.
