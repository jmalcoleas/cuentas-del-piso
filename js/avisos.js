// Responsable: persona A (issue 7). Mensajes como «Gasto guardado», con «Deshacer» si hace falta.
const Avisos = (() => {
  let claveActual = null; // clave del aviso visible, para poder traducirlo

  const texto = () => document.getElementById("aviso-texto");
  const boton = () => document.getElementById("aviso-deshacer");

  // Quita el aviso. El hueco se oculta solo con CSS cuando el texto está vacío.
  function ocultar() {
    claveActual = null;
    texto().textContent = "";
    boton().hidden = true;
    boton().onclick = null;
  }

  return {
    // Enseña el aviso de esa clave. Si recibe la función deshacer, enseña también el botón.
    mostrar(clave, deshacer) {
      claveActual = clave;
      texto().textContent = I18n.t(clave);
      if (typeof deshacer === "function") {
        boton().hidden = false;
        boton().onclick = () => { ocultar(); deshacer(); };
      } else {
        boton().hidden = true;
        boton().onclick = null;
      }
    },

    ocultar,

    // Vuelve a escribir el aviso visible en el idioma nuevo. El botón se traduce con data-i18n.
    traducir() {
      if (claveActual) texto().textContent = I18n.t(claveActual);
    },
  };
})();
