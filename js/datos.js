// Responsable: persona B (issue 4). Gastos, cálculos y guardado en localStorage.
// Los importes van siempre en céntimos enteros y las fechas como "2026-12-05".
const Datos = (() => {
  const CLAVE = "ipm-gastos";

  const PERSONAS = [
    { id: "ana", nombre: "Ana" },
    { id: "bruno", nombre: "Bruno" },
    { id: "carla", nombre: "Carla" },
    { id: "dani", nombre: "Dani" },
  ];

  // Datos de ejemplo del apartado 7 del plan.
  const EJEMPLO = [
    { id: "1", concepto: "Alquiler", centimos: 123450, fecha: "2026-12-01", pagador: "ana" },
    { id: "2", concepto: "Compra", centimos: 4860, fecha: "2026-12-03", pagador: "bruno" },
    { id: "3", concepto: "Internet", centimos: 3000, fecha: "2026-12-05", pagador: "carla" },
  ];

  // Lista de gastos en memoria. Se rellena al cargar el archivo.
  let lista = [];

  // Devuelve una copia independiente de una lista de gastos.
  const clonar = (gastos) => gastos.map((g) => ({ ...g }));

  // Comprueba que un gasto leído de localStorage tiene la forma correcta.
  const esGastoValido = (g) =>
    g && typeof g.id === "string" && typeof g.concepto === "string" &&
    Number.isInteger(g.centimos) && /^\d{4}-\d{2}-\d{2}$/.test(g.fecha) &&
    PERSONAS.some((p) => p.id === g.pagador);

  // Guarda la lista en el navegador después de cada cambio.
  const guardar = () => {
    try { localStorage.setItem(CLAVE, JSON.stringify(lista)); } catch (error) { /* sin localStorage */ }
  };

  // Lee la lista guardada. La primera vez (o si está dañada) carga los datos de ejemplo.
  const cargar = () => {
    let guardados = null;
    try { guardados = JSON.parse(localStorage.getItem(CLAVE)); } catch (error) { guardados = null; }
    if (Array.isArray(guardados) && guardados.every(esGastoValido)) {
      lista = guardados;
    } else {
      lista = clonar(EJEMPLO);
      guardar();
    }
  };

  // Crea un id que no se repite.
  let contador = 0;
  const nuevoId = () => Date.now().toString(36) + "-" + (contador++).toString(36);

  // Parte cada gasto entre cuatro. Los céntimos que sobran se suman de uno en uno
  // a Ana, Bruno, Carla y Dani, por ese orden. Devuelve lo que le toca a cada uno.
  const partes = () => {
    const toca = {};
    PERSONAS.forEach((p) => { toca[p.id] = 0; });
    for (const g of lista) {
      const base = Math.floor(g.centimos / PERSONAS.length);
      const sobran = g.centimos - base * PERSONAS.length;
      PERSONAS.forEach((p, i) => { toca[p.id] += base + (i < sobran ? 1 : 0); });
    }
    return toca;
  };

  cargar();

  return {
    personas() {
      return PERSONAS.map((p) => ({ ...p }));
    },

    // Del más reciente al más antiguo. Con la misma fecha, primero el último añadido.
    gastos() {
      return lista
        .map((g, posicion) => ({ g, posicion }))
        .sort((a, b) => (a.g.fecha === b.g.fecha ? a.posicion - b.posicion : (a.g.fecha < b.g.fecha ? 1 : -1)))
        .map(({ g }) => ({ ...g }));
    },

    // Añade el gasto al principio de la lista y guarda.
    anadirGasto({ concepto, centimos, fecha, pagador }) {
      lista.unshift({ id: nuevoId(), concepto: String(concepto).trim(), centimos, fecha, pagador });
      guardar();
    },

    borrarGasto(id) {
      lista = lista.filter((g) => g.id !== id);
      guardar();
    },

    total() {
      return lista.reduce((suma, g) => suma + g.centimos, 0);
    },

    // Lo que ha pagado cada uno menos lo que le toca: positivo recibe, negativo debe.
    saldos() {
      const toca = partes();
      return PERSONAS.map((p) => {
        const pagado = lista.filter((g) => g.pagador === p.id).reduce((s, g) => s + g.centimos, 0);
        return { persona: p.id, centimos: pagado - toca[p.id] };
      });
    },

    // Quien más debe paga a quien más recibe, hasta que todos quedan a cero.
    pagos() {
      const quedan = Datos.saldos().map((s) => ({ ...s }));
      const resultado = [];
      for (;;) {
        const deudor = quedan.reduce((a, b) => (b.centimos < a.centimos ? b : a));
        const acreedor = quedan.reduce((a, b) => (b.centimos > a.centimos ? b : a));
        if (deudor.centimos >= 0 || acreedor.centimos <= 0) break;
        const cantidad = Math.min(-deudor.centimos, acreedor.centimos);
        resultado.push({ de: deudor.persona, a: acreedor.persona, centimos: cantidad });
        deudor.centimos += cantidad;
        acreedor.centimos -= cantidad;
      }
      return resultado;
    },

    // "12,50" o "12.50" -> 1250. Sin separador de miles, dos decimales como máximo,
    // mayor que 0 y hasta 10.000 €. Si no es válido, devuelve null.
    leerImporte(texto) {
      const limpio = String(texto ?? "").trim();
      const partesNumero = /^(\d+)(?:[.,](\d{1,2}))?$/.exec(limpio);
      if (!partesNumero) return null;
      const euros = Number(partesNumero[1]);
      const centimos = Number((partesNumero[2] || "").padEnd(2, "0"));
      const resultado = euros * 100 + centimos;
      if (resultado <= 0 || resultado > 1000000) return null;
      return resultado;
    },

    // Copia de la lista para poder deshacer.
    copia() {
      return clonar(lista);
    },

    // Vuelve a una copia anterior y guarda.
    restaurar(copia) {
      lista = clonar(copia);
      guardar();
    },

    // Vuelve a los tres gastos de ejemplo y guarda.
    restablecer() {
      lista = clonar(EJEMPLO);
      guardar();
    },
  };
})();
