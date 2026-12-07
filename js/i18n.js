// Responsable: persona A (issue 3). Textos y formatos en español e inglés.
const I18n = (() => {
  const IDIOMAS = ["es-ES", "en-US"];
  const CLAVE_GUARDADA = "ipm-idioma";

  // Textos del anexo de PLAN.md. {nombre} se sustituye por el dato que se pase.
  const TEXTOS = {
    "es-ES": {
      titulo: "Cuentas del piso",
      modoOscuro: "Modo oscuro",
      gastos: "Gastos",
      saldos: "Saldos",
      anadir: "Añadir gasto",
      numGastos1: "1 gasto",
      numGastos: "{n} gastos",
      total: "Total: {importe}",
      pagadoPor: "Pagó {nombre}",
      sinGastos: "Todavía no hay gastos. Añade el primero.",
      borrar: "Borrar",
      deshacer: "Deshacer",
      restablecer: "Restablecer datos de ejemplo",
      obligatorios: "Todos los campos son obligatorios.",
      concepto: "Concepto",
      importe: "Importe en euros",
      ayudaImporte: "Ejemplo: 12,50",
      fecha: "Fecha",
      dia: "Día",
      mes: "Mes",
      anio: "Año",
      quienPago: "Quién pagó",
      elige: "Elige una persona",
      guardar: "Guardar gasto",
      cancelar: "Cancelar",
      errConcepto: "Escribe un concepto, por ejemplo «Cena».",
      errImporte: "Escribe un importe, por ejemplo 12,50.",
      errRango: "Escribe un número mayor que 0, hasta 10000, con dos decimales como máximo.",
      errFecha: "Esa fecha no existe. Revisa el día y el mes.",
      errPagador: "Elige quién pagó.",
      debe: "Debe {importe}",
      recibe: "Recibe {importe}",
      enPaz: "En paz",
      quienPaga: "Quién paga a quién",
      pago: "{de} paga {importe} a {a}",
      sinDeudas: "No hay deudas pendientes.",
      avisoGuardado: "Gasto guardado.",
      avisoBorrado: "Gasto borrado.",
      avisoRestablecido: "Datos restablecidos.",
    },
    "en-US": {
      titulo: "Apartment Expenses",
      modoOscuro: "Dark mode",
      gastos: "Expenses",
      saldos: "Balances",
      anadir: "Add expense",
      numGastos1: "1 expense",
      numGastos: "{n} expenses",
      total: "Total: {importe}",
      pagadoPor: "Paid by {nombre}",
      sinGastos: "No expenses yet. Add the first one.",
      borrar: "Delete",
      deshacer: "Undo",
      restablecer: "Reset sample data",
      obligatorios: "All fields are required.",
      concepto: "Description",
      importe: "Amount in euros",
      ayudaImporte: "Example: 12.50",
      fecha: "Date",
      dia: "Day",
      mes: "Month",
      anio: "Year",
      quienPago: "Who paid",
      elige: "Choose a person",
      guardar: "Save expense",
      cancelar: "Cancel",
      errConcepto: "Enter a description, such as “Dinner”.",
      errImporte: "Enter an amount, such as 12.50.",
      errRango: "Enter a number greater than 0, up to 10000, with no more than two decimals.",
      errFecha: "That date doesn't exist. Check the day and month.",
      errPagador: "Choose who paid.",
      debe: "Owes {importe}",
      recibe: "Gets back {importe}",
      enPaz: "Settled up",
      quienPaga: "Who pays whom",
      pago: "{de} pays {a} {importe}",
      sinDeudas: "No outstanding debts.",
      avisoGuardado: "Expense saved.",
      avisoBorrado: "Expense deleted.",
      avisoRestablecido: "Data reset.",
    },
  };

  // Lee el último idioma usado. Si no hay ninguno, o no se puede leer, español.
  function idiomaGuardado() {
    try {
      const guardado = localStorage.getItem(CLAVE_GUARDADA);
      if (IDIOMAS.includes(guardado)) return guardado;
    } catch (error) { /* sin localStorage se usa el idioma por defecto */ }
    return "es-ES";
  }

  let actual = idiomaGuardado();

  // Convierte "2026-12-05" en una fecha local con año, mes y día, sin perder un día por la zona horaria.
  function crearFecha(iso) {
    const [anio, mes, dia] = iso.split("-").map(Number);
    return new Date(anio, mes - 1, dia);
  }

  return {
    // Idioma actual: "es-ES" o "en-US".
    idioma() { return actual; },

    // Cambia el idioma y lo guarda para la próxima vez.
    cambiar(idioma) {
      if (!IDIOMAS.includes(idioma)) return;
      actual = idioma;
      try { localStorage.setItem(CLAVE_GUARDADA, idioma); } catch (error) { /* se ignora */ }
    },

    // Devuelve el texto de una clave en el idioma actual, con sus datos puestos.
    t(clave, datos = {}) {
      const texto = TEXTOS[actual][clave] ?? TEXTOS["es-ES"][clave] ?? clave;
      return texto.replace(/\{(\w+)\}/g, (marca, nombre) => (nombre in datos ? String(datos[nombre]) : marca));
    },

    // 123450 céntimos → "1.234,50 €" o "€1,234.50".
    dinero(centimos) {
      return new Intl.NumberFormat(actual, { style: "currency", currency: "EUR", useGrouping: "always" })
        .format(centimos / 100);
    },

    // 1250 céntimos → "12,50" o "12.50", sin separador de miles, para el campo del formulario.
    numero(centimos) {
      return new Intl.NumberFormat(actual, { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: false })
        .format(centimos / 100);
    },

    // "2026-12-05" → "5 de diciembre de 2026" o "December 5, 2026".
    fecha(iso) {
      return new Intl.DateTimeFormat(actual, { day: "numeric", month: "long", year: "numeric" }).format(crearFecha(iso));
    },

    // Los 12 meses en el idioma actual: "enero"… o "January"…
    meses() {
      const formato = new Intl.DateTimeFormat(actual, { month: "long" });
      return Array.from({ length: 12 }, (_, i) => formato.format(new Date(2026, i, 1)));
    },
  };
})();
