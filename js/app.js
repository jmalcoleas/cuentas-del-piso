// Responsable: José María (issue 6). Menú y cambio de idioma.
const App = {
  vistas: { gastos: VistaGastos, formulario: VistaFormulario, saldos: VistaSaldos },

  // Muestra una pantalla y lleva el foco a su título.
  ir(nombre, moverFoco = true) {
    for (const clave of Object.keys(App.vistas)) {
      const activa = clave === nombre;
      document.getElementById("vista-" + clave).hidden = !activa;
      const boton = document.querySelector(`[data-ir="${clave}"]`);
      if (activa) boton.setAttribute("aria-current", "page");
      else boton.removeAttribute("aria-current");
    }
    App.vistas[nombre].mostrar();
    if (moverFoco) document.querySelector(`#vista-${nombre} h2`).focus();
  },

  // Cambia textos y formatos sin recargar ni vaciar el formulario.
  cambiarIdioma(idioma) {
    I18n.cambiar(idioma);
    document.documentElement.lang = idioma;
    document.querySelectorAll("[data-idioma]").forEach((boton) =>
      boton.setAttribute("aria-pressed", String(boton.dataset.idioma === idioma)));
    document.querySelectorAll("[data-i18n]").forEach((elemento) => {
      elemento.textContent = I18n.t(elemento.dataset.i18n);
    });
    document.title = I18n.t("titulo");
    Object.values(App.vistas).forEach((vista) => vista.traducir());
    Avisos.traducir();
  },

  iniciar() {
    document.querySelectorAll("[data-ir]").forEach((boton) =>
      boton.addEventListener("click", () => { Avisos.ocultar(); App.ir(boton.dataset.ir); }));
    document.querySelectorAll("[data-idioma]").forEach((boton) =>
      boton.addEventListener("click", () => App.cambiarIdioma(boton.dataset.idioma)));
    Object.values(App.vistas).forEach((vista) => vista.iniciar());
    App.cambiarIdioma(I18n.idioma());
    App.ir("gastos", false);
  },
};
App.iniciar();
