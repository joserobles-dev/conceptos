export const RETOS_PATRONES = [
  {
    lenguaje: "HTTP / PHP 8",
    codigo: `Un usuario pulsa F5 después de enviar un formulario POST que respondió 200 OK con HTML,
y la aplicación inserta una segunda fila idéntica en la base de datos.`,
    respuesta: "prg",
    motivo: "El navegador repite la última petición POST al recargar la página.",
    arreglo: "Responde 303 See Other hacia una ruta GET que muestre la confirmación.",
  },
  {
    lenguaje: "HTML / CSS / JS",
    codigo: `El servicio externo de mapas cambia sus claves de lat_deg/lon_deg a latitude/longitude
y hay que modificar 14 componentes de interfaz.`,
    respuesta: "adapter",
    motivo: "El formato externo se filtró por toda la aplicación sin frontera de traducción.",
    arreglo: "Centraliza la conversión en una función adaptadora al recibir la respuesta.",
  },
  {
    lenguaje: "HTTP / JS + PHP 8",
    codigo: `Una app móvil en cobertura inestable reintenta un POST /api/pedidos por fetch()
tras agotar el tiempo de espera y cobra dos veces el mismo carrito.`,
    respuesta: "idempotency",
    motivo: "POST no es idempotente por defecto si el servidor no reconoce reintentos.",
    arreglo: "Envía una cabecera Idempotency-Key por intento de compra y cachea la respuesta en servidor.",
  },
  {
    lenguaje: "PHP 8",
    codigo: `El controlador HTTP concatena consultas PDO directamente y no puedes ejecutar
las reglas de negocio en pruebas rápidas sin levantar MySQL.`,
    respuesta: "repository",
    motivo: "El acceso a datos está acoplado al controlador en lugar de vivir tras una interfaz.",
    arreglo: "Extrae un contrato Repositorio con métodos de dominio e inyecta la implementación.",
  },
    {
    lenguaje: "HTML / CSS / JS",
    codigo: `Cada vez que se añade un artículo al carrito, la función editarCarrito() importa y llama
a cinco módulos distintos (cabecera, barra lateral, cupón, puntos y analítica).`,
    respuesta: "observer",
    motivo: "El emisor conoce y coordina manualmente a todos los consumidores del cambio.",
    arreglo: "Emite un CustomEvent en un EventTarget compartido y deja que cada módulo se suscriba.",
  },
  {
    lenguaje: "PHP 8",
    codigo: `Necesitas medir latencia y comprobar permisos en seis handlers distintos sin copiar
el mismo bloque try/finally dentro de cada uno.`,
    respuesta: "decorator",
    motivo: "Se trata de comportamiento transversal que rodea la ejecución principal.",
    arreglo: "Envuelve cada handler con un middleware o decorador que delegue en $siguiente.",
  },
  {
    lenguaje: "HTTP / PHP 8",
    codigo: `El INSERT del pedido hace commit en SQL, pero justo después falla la llamada HTTP
a la cola de facturación y el pedido queda sin factura para siempre.`,
    respuesta: "outbox",
    motivo: "Escribir en dos sistemas distintos sin transacción compartida permite éxitos parciales.",
    arreglo: "Guarda el evento pendiente en una tabla outbox dentro de la misma transacción SQL.",
  },

];
