# Herramientas de verificación (`_curso/dev`)

Ejecuta estos comandos desde `_curso/dev/` (o desde la raíz pasando la ruta):

```powershell
node _curso/dev/probar-paginas.cjs
node _curso/dev/probar-retos.mjs
python _curso/dev/probar-retos-php.py
```

- `probar-paginas.cjs`: valida HTML, scripts referenciados, `restaurante-datos.js`, `galeria/*.js` y `ejercicios.js` (etiquetas de `clasifica`, número de `___` en `huecos`, existencia de `retos/` y `tests/`, IDs únicos y ausencia de `${` en plantillas de `ejercicios.js`).
- `probar-retos.mjs`: verifica que cada reto JS falle con el archivo inicial y pase todos los tests con su solución de referencia en `_curso/dev/soluciones/<concepto>/<test>.mjs`.
- `probar-retos-php.py`: verifica lo mismo para los retos PHP usando `php` en CLI y `LAB_RETO`.
- `probar-css.html`: ábrelo en `http://localhost/conceptos/_curso/dev/probar-css.html` para probar los 7 retos CSS en `<iframe>` real en el navegador.
