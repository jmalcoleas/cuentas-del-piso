// Responsable: persona B (issue 4). Gastos, cálculos y guardado. Versión provisional.
const Datos = {
  lista: [
    { id: "1", concepto: "Alquiler", centimos: 123450, fecha: "2026-12-01", pagador: "ana" },
    { id: "2", concepto: "Compra", centimos: 4860, fecha: "2026-12-03", pagador: "bruno" },
    { id: "3", concepto: "Internet", centimos: 3000, fecha: "2026-12-05", pagador: "carla" },
  ],
  personas() {
    return [{ id: "ana", nombre: "Ana" }, { id: "bruno", nombre: "Bruno" },
      { id: "carla", nombre: "Carla" }, { id: "dani", nombre: "Dani" }];
  },
  gastos() { return Datos.lista; },            // PENDIENTE: del más reciente al más antiguo
  anadirGasto(gasto) {},                       // PENDIENTE
  borrarGasto(id) {},                          // PENDIENTE
  total() { return 131310; },                  // PENDIENTE: calcularlo
  saldos() { return [{ persona: "ana", centimos: 90622 }, { persona: "dani", centimos: -32827 }]; }, // PENDIENTE
  pagos() { return [{ de: "dani", a: "ana", centimos: 32827 }]; }, // PENDIENTE
  leerImporte(texto) { return null; },         // PENDIENTE: "12,50" o "12.50" -> 1250; si no vale, null
  copia() { return []; },                      // PENDIENTE: copia de la lista, para deshacer
  restaurar(copia) {},                         // PENDIENTE: vuelve a esa copia y guarda
  restablecer() {},                            // PENDIENTE: vuelve a los tres gastos de ejemplo
};
