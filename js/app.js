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

  // Pone el modo claro u oscuro. Los colores de cada uno están en estilos.css.
  ponerTema(oscuro) {
    document.documentElement.dataset.tema = oscuro ? "oscuro" : "claro";
    document.getElementById("tema").setAttribute("aria-checked", String(oscuro));
  },

  // Al abrir, usa lo último que eligió el usuario. Si nunca eligió, lo que tenga su dispositivo.
  iniciarTema() {
    let guardado = null;
    try { guardado = localStorage.getItem("ipm-tema"); } catch (error) { /* sin localStorage */ }
    App.ponerTema(guardado ? guardado === "oscuro" : matchMedia("(prefers-color-scheme: dark)").matches);
    document.getElementById("tema").addEventListener("click", () => {
      App.ponerTema(document.documentElement.dataset.tema !== "oscuro");
      try { localStorage.setItem("ipm-tema", document.documentElement.dataset.tema); } catch (error) { /* se ignora */ }
    });
  },

  iniciar() {
    App.iniciarTema();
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
