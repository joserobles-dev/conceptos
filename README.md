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

## Curso «paso a paso» (para no programadores)

Además de las guías visuales, el repositorio incluye [`curso.html`](curso.html), un curso guiado con la metáfora de un restaurante dividido en tres pasos por cada concepto (`<concepto>/curso/`):

1. **Entender (`restaurante.html`)**: juego interactivo por niveles (6 niveles en SOLID, DRY, KISS/YAGNI y Arquitectura; 8 en Patrones).
2. **Reconocer (`galeria.html`)**: casos reales clasificados en 3 niveles, incluyendo ~25 % de casos «cuándo NO aplicar» (`100` en SOLID, `80` en DRY, `80` en KISS/YAGNI, `96` en Patrones, `80` en Arquitectura).
3. **Practicar (`index.php`)**: laboratorio con ejercicios de observar, completar y escribir código JS, CSS y PHP (`45` en SOLID, `32` en cada uno de los otros cuatro).

Toda la web comparte una barra de navegación global ([`_curso/nav.js`](_curso/nav.js)) con migas de pan, selector de temas, botón de **Glosario** en lenguaje llano y aviso si se abre por `file://`.

> **Nota sobre hosting público**: en el paso 3 (Laboratorio), los retos de escribir PHP (`_curso/motor.php`) solo ejecutan código del alumno cuando la petición llega desde `localhost` (`127.0.0.1` / `::1`) por seguridad (como no dejar entrar a cualquiera en la cocina a encender los fogones). En un hosting público funcionarán con normalidad el restaurante, la galería, los ejercicios de observar/completar y los retos de JS y CSS.
>
> **Para probar también los retos de escribir PHP en tu ordenador (sin saber programar):**
> 1. Descarga o descomprime la carpeta `conceptos` dentro de `C:\xampp\htdocs\` (o la carpeta `htdocs` de tu XAMPP).
> 2. Abre **XAMPP Control Panel** y pulsa **Start** en **Apache**.
> 3. Abre tu navegador y entra en `http://localhost/conceptos/curso.html`.
> 4. Entra en el paso **3 · Practicar** y pulsa *Comprobar* en cualquier ejercicio PHP.

## Verificación (`_curso/dev/`)

```bash
node _curso/dev/probar-paginas.cjs
node _curso/dev/probar-retos.mjs
python _curso/dev/probar-retos-php.py
```

Para probar los 7 retos CSS en un `<iframe>` real en el navegador, abre `_curso/dev/probar-css.html` desde el servidor web.

## Licencia

Distribuido bajo licencia MIT. Consulta el archivo `LICENSE` para más detalles.
