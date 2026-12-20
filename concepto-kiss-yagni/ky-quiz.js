export const RETOS_KY_WEB = [
  {
    lenguaje: "HTML / CSS / JS",
    codigo: `// La tienda solo vende en euros dentro de España
function convertirPrecio(euros, divisaDestino = "EUR", usarOraculoFuturo = false) {
  if (usarOraculoFuturo) throw new Error("Pendiente para 2028");
  return euros;
}`,
    respuesta: "yagni",
    motivo: "Añade parámetros y una rama de error para una función futura que nadie ha pedido.",
    arreglo: "Usa directamente el importe en euros hasta que exista un requisito real de multimoneda.",
  },
  {
    lenguaje: "HTML / CSS / JS",
    codigo: `function esPar(n) {
  const resto = n % 2;
  if (resto === 0) {
    return true;
  } else {
    return false;
  }
}`,
    respuesta: "kiss",
    motivo: "El requisito sí es real, pero envuelve una expresión booleana en 6 líneas innecesarias.",
    arreglo: "Devuelve directamente n % 2 === 0.",
  },
];

export const RETOS_KY_PHP = [
  {
    lenguaje: "PHP 8",
    codigo: `<?php
abstract class FabricaExportadorAbstracta {
  abstract public function crearExportador(string $canal): object;
}
// Solo existe exportación CSV en toda la aplicación`,
    respuesta: "yagni",
    motivo: "Crea una jerarquía de fábricas para elegir entre un único formato existente.",
    arreglo: "Escribe una función exportarCsv(array $filas): string y extrae interfaz solo al añadir el segundo formato.",
  },
  {
    lenguaje: "PHP 8",
    codigo: `<?php
function costeEnvio(float $subtotal): float {
  return $subtotal >= 50.0 ? 0.0 : 4.95;
}`,
    respuesta: "ok",
    motivo: "Resuelve la regla exacta en una línea legible y sin abstracciones especulativas.",
    arreglo: "No hace falta tocarla.",
  },
];
