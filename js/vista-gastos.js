// Responsable: persona A (issue 7). Lista de gastos con su total, borrar, deshacer y restablecer.
const VistaGastos = (() => {
  // Lleva el foco al título de la pantalla, para no perderlo al redibujar la lista.
  function enfocarTitulo() {
    document.querySelector("#vista-gastos h2").focus();
  }

  // Crea la tarjeta de un gasto: concepto, importe, quién pagó con la fecha y el botón Borrar.
  function tarjetaGasto(gasto, nombres) {
    const li = document.createElement("li");
    li.className = "tarjeta";

    const concepto = document.createElement("strong");
    concepto.textContent = gasto.concepto;

    const importe = document.createElement("span");
    importe.className = "importe";
    importe.textContent = I18n.dinero(gasto.centimos);

    const detalle = document.createElement("span");
    detalle.className = "detalle";
    detalle.textContent = I18n.t("pagadoPor", { nombre: nombres[gasto.pagador] || gasto.pagador })
      + " · " + I18n.fecha(gasto.fecha);

    const borrar = document.createElement("button");
    borrar.type = "button";
    borrar.className = "borrar";
    borrar.dataset.id = gasto.id;
    borrar.textContent = I18n.t("borrar");
    // El lector de pantalla dice qué gasto se borra: «Borrar: Internet».
    borrar.setAttribute("aria-label", I18n.t("borrar") + ": " + gasto.concepto);

    li.append(concepto, " ", importe, detalle, borrar);
    return li;
  }

  // Vuelve a pintar el total y la lista con los datos y el idioma actuales.
  function dibujar() {
    const gastos = Datos.gastos();
    const nombres = {};
    Datos.personas().forEach((persona) => { nombres[persona.id] = persona.nombre; });

    const total = document.getElementById("gastos-total");
    if (gastos.length === 0) {
      total.textContent = I18n.t("sinGastos");
    } else {
      const cuantos = gastos.length === 1 ? I18n.t("numGastos1") : I18n.t("numGastos", { n: gastos.length });
      total.textContent = cuantos + " · " + I18n.t("total", { importe: I18n.dinero(Datos.total()) });
    }

    document.getElementById("gastos-lista").replaceChildren(
      ...gastos.map((gasto) => tarjetaGasto(gasto, nombres)));
  }

  // Hace un cambio (borrar o restablecer) guardando antes una copia para poder deshacerlo.
  function cambiarConDeshacer(cambio, claveAviso) {
    const copia = Datos.copia();
    cambio();
    dibujar();
    Avisos.mostrar(claveAviso, () => {
      Datos.restaurar(copia);
      dibujar();
      enfocarTitulo();
    });
    enfocarTitulo();
  }

  return {
    // Prepara los botones una sola vez. La lista usa un único escuchador para todos sus «Borrar».
    iniciar() {
      document.getElementById("gastos-lista").addEventListener("click", (evento) => {
        const boton = evento.target.closest("button.borrar");
        if (boton) cambiarConDeshacer(() => Datos.borrarGasto(boton.dataset.id), "avisoBorrado");
      });
      document.getElementById("gastos-restablecer").addEventListener("click", () =>
        cambiarConDeshacer(() => Datos.restablecer(), "avisoRestablecido"));
    },

    mostrar: dibujar,
    traducir: dibujar,
  };
})();
