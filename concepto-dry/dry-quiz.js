export const RETOS_DRY_WEB = [
  {
    lenguaje: "HTML / CSS / JS",
    codigo: `const precioLista = (n) => n * 1.21;
const precioResumen = (n) => n * 1.21;
const precioModal = (n) => n * 1.21;`,
    respuesta: "dry",
    motivo: "Las tres funciones repiten la misma regla fiscal (IVA general).",
    arreglo: "Centraliza el tipo de IVA en un único Map o léelo desde el endpoint PHP.",
  },
  {
    lenguaje: "HTML / CSS / JS",
    codigo: `const edadMinimaRegistro = 18;
const diasValidezCupon = 18;`,
    respuesta: "separado",
    motivo: "El número 18 coincide por azar; edad legal y caducidad comercial cambian por motivos distintos.",
    arreglo: "Mantén dos constantes independientes con nombres de dominio claros.",
  },
];

export const RETOS_DRY_PHP = [
  {
    lenguaje: "PHP 8",
    codigo: `<?php
// En alta.php
if (!filter_var($correo, FILTER_VALIDATE_EMAIL)) { exit('Inválido'); }
// En perfil.php
if (!filter_var($correo, FILTER_VALIDATE_EMAIL)) { exit('Inválido'); }`,
    respuesta: "dry",
    motivo: "La política de validación y el mensaje de error están copiados en dos controladores.",
    arreglo: "Extrae una función validarCorreo(string $correo): ?string reutilizada por ambos.",
  },
  {
    lenguaje: "PHP 8",
    codigo: `<?php
final class AltaCliente {
  public function nombreCompleto(string $nombre, string $apellido): string {
    return trim($nombre . ' ' . $apellido);
  }
}
final class FirmaContrato {
  public function firmante(string $nombre, string $apellido): string {
    return mb_strtoupper(trim($nombre . ' ' . $apellido));
  }
}`,
    respuesta: "separado",
    motivo: "Aunque ambas concatenan nombre y apellido, el contrato legal tiene formato propio.",
    arreglo: "No metas banderas booleanas en una clase compartida solo para ahorrar una línea.",
  },
];
