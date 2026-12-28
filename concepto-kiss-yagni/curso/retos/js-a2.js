// Aquí hay una fábrica y una clase envoltorio que no aportan nada para saludar o despedir.
// Elimina la fábrica y la clase y exporta directamente: crearAviso(texto) -> "Aviso: " + texto.

class FabricaDeAvisos {
  static crear() {
    return new ServicioDeAvisos();
  }
}

class ServicioDeAvisos {
  formatear(texto) {
    return "Aviso: " + texto;
  }
}

export function crearAviso(texto) {
  return FabricaDeAvisos.crear().formatear(texto);
}
