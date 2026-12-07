// Responsable: persona C (issue 9).
const VistaFormulario = (() => {
  // Guarda las claves de los errores activos para volver a escribirlos si cambia el idioma
  let erroresActivos = {};

  // Escribe o limpia un mensaje de error en un campo concreto
  function ponerError(idCampo, idError, clave) {
    const campo = document.getElementById(idCampo);
    const parrafoError = document.getElementById(idError);

    if (clave) {
      erroresActivos[idCampo] = { idError, clave };
      parrafoError.textContent = I18n.t(clave);
      campo.setAttribute("aria-invalid", "true");
    } else {
      delete erroresActivos[idCampo];
      parrafoError.textContent = "";
      campo.removeAttribute("aria-invalid");
    }
  }

  // Borra todos los mensajes de error y marcas de invalidez antes de validar
  function limpiarErrores() {
    erroresActivos = {};
    ponerError("concepto", "error-concepto", "");
    ponerError("importe", "error-importe", "");
    ponerError("dia", "error-fecha", "");
    ponerError("mes", "error-fecha", "");
    ponerError("anio", "error-fecha", "");
    ponerError("pagador", "error-pagador", "");
  }

  // Comprueba que la combinación de día, mes y año exista realmente en el calendario
  function esFechaValida(dia, mes, anio) {
    const fecha = new Date(anio, mes - 1, dia);
    return (
      fecha.getFullYear() === anio &&
      fecha.getMonth() === mes - 1 &&
      fecha.getDate() === dia
    );
  }

  // Rellena los desplegables de día, mes, año y pagador
  function rellenarSelectores() {
    const selDia = document.getElementById("dia");
    const selMes = document.getElementById("mes");
    const selAnio = document.getElementById("anio");
    const selPagador = document.getElementById("pagador");

    // Días del 1 al 31
    selDia.textContent = "";
    for (let d = 1; d <= 31; d += 1) {
      const opcion = document.createElement("option");
      opcion.value = String(d);
      opcion.textContent = String(d);
      selDia.appendChild(opcion);
    }

    // Meses en el idioma actual
    selMes.textContent = "";
    const meses = I18n.meses();
    meses.forEach((nombreMes, indice) => {
      const opcion = document.createElement("option");
      opcion.value = String(indice + 1);
      opcion.textContent = nombreMes;
      selMes.appendChild(opcion);
    });

    // Año actual y año anterior
    selAnio.textContent = "";
    const anioActual = new Date().getFullYear();
    [anioActual, anioActual - 1].forEach((anio) => {
      const opcion = document.createElement("option");
      opcion.value = String(anio);
      opcion.textContent = String(anio);
      selAnio.appendChild(opcion);
    });

    // Opción por defecto y lista de personas del piso
    selPagador.textContent = "";
    const opcionVacia = document.createElement("option");
    opcionVacia.value = "";
    opcionVacia.textContent = I18n.t("elige");
    selPagador.appendChild(opcionVacia);

    Datos.personas().forEach((persona) => {
      const opcion = document.createElement("option");
      opcion.value = persona.id;
      opcion.textContent = persona.nombre;
      selPagador.appendChild(opcion);
    });
  }

  // Valida los campos en orden y guarda el gasto si todo es correcto
  function guardar(evento) {
    evento.preventDefault();
    limpiarErrores();

    const inputConcepto = document.getElementById("concepto");
    const inputImporte = document.getElementById("importe");
    const selDia = document.getElementById("dia");
    const selMes = document.getElementById("mes");
    const selAnio = document.getElementById("anio");
    const selPagador = document.getElementById("pagador");

    const concepto = inputConcepto.value.trim();
    const textoImporte = inputImporte.value.trim();
    const centimos = textoImporte ? Datos.leerImporte(textoImporte) : null;
    const dia = Number(selDia.value);
    const mes = Number(selMes.value);
    const anio = Number(selAnio.value);
    const pagador = selPagador.value;

    let primerCampoInvalido = null;

    // 1. Concepto
    if (!concepto) {
      ponerError("concepto", "error-concepto", "errConcepto");
      if (!primerCampoInvalido) primerCampoInvalido = inputConcepto;
    }

    // 2. Importe
    if (!textoImporte) {
      ponerError("importe", "error-importe", "errImporte");
      if (!primerCampoInvalido) primerCampoInvalido = inputImporte;
    } else if (centimos === null) {
      ponerError("importe", "error-importe", "errRango");
      if (!primerCampoInvalido) primerCampoInvalido = inputImporte;
    }

    // 3. Fecha
    if (!esFechaValida(dia, mes, anio)) {
      ponerError("dia", "error-fecha", "errFecha");
      selMes.setAttribute("aria-invalid", "true");
      selAnio.setAttribute("aria-invalid", "true");
      if (!primerCampoInvalido) primerCampoInvalido = selDia;
    }

    // 4. Pagador
    if (!pagador) {
      ponerError("pagador", "error-pagador", "errPagador");
      if (!primerCampoInvalido) primerCampoInvalido = selPagador;
    }

    // Si hay errores, lleva el foco al primero y no guarda
    if (primerCampoInvalido) {
      primerCampoInvalido.focus();
      return;
    }

    // Formatea la fecha como AAAA-MM-DD
    const fechaISO = `${anio}-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;

    Datos.anadirGasto({
      concepto,
      centimos,
      fecha: fechaISO,
      pagador,
    });

    App.ir("gastos");
    Avisos.mostrar("avisoGuardado");
  }

  // Prepara los eventos del formulario una sola vez al arrancar
  function iniciar() {
    const formulario = document.getElementById("formulario");
    const botonCancelar = document.getElementById("formulario-cancelar");

    formulario.addEventListener("submit", guardar);
    botonCancelar.addEventListener("click", () => {
      limpiarErrores();
      App.ir("gastos");
    });
  }

  // Vacía el formulario y selecciona la fecha actual al entrar en la pantalla
  function mostrar() {
    limpiarErrores();
    rellenarSelectores();

    document.getElementById("concepto").value = "";
    document.getElementById("importe").value = "";

    const hoy = new Date();
    document.getElementById("dia").value = String(hoy.getDate());
    document.getElementById("mes").value = String(hoy.getMonth() + 1);
    document.getElementById("anio").value = String(hoy.getFullYear());
    document.getElementById("pagador").value = "";
  }

  // Traduce meses, opción por defecto, errores visibles e importe sin perder los datos escritos
  function traducir() {
    const selMes = document.getElementById("mes");
    const selPagador = document.getElementById("pagador");
    const inputImporte = document.getElementById("importe");

    const mesSeleccionado = selMes.value;
    const pagadorSeleccionado = selPagador.value;

    // Actualiza los nombres de los meses manteniendo el elegido
    const meses = I18n.meses();
    Array.from(selMes.options).forEach((opcion, indice) => {
      opcion.textContent = meses[indice];
    });
    selMes.value = mesSeleccionado;

    // Actualiza la primera opción de pagador manteniendo la persona elegida
    if (selPagador.options.length > 0) {
      selPagador.options[0].textContent = I18n.t("elige");
    }
    selPagador.value = pagadorSeleccionado;

    // Si el importe escrito es válido, lo reformatea con el separador decimal del nuevo idioma
    const textoImporte = inputImporte.value.trim();
    if (textoImporte) {
      const centimos = Datos.leerImporte(textoImporte);
      if (centimos !== null) {
        inputImporte.value = I18n.numero(centimos);
      }
    }

    // Vuelve a traducir los mensajes de error que estuvieran visibles
    Object.keys(erroresActivos).forEach((idCampo) => {
      const { idError, clave } = erroresActivos[idCampo];
      document.getElementById(idError).textContent = I18n.t(clave);
    });
  }

  return {
    iniciar,
    mostrar,
    traducir,
  };
})();