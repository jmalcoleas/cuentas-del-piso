// Responsable: persona A (issue 3). Textos y formatos. Versión provisional.
const I18n = {
  actual: "es-ES",
  idioma() { return I18n.actual; },
  cambiar(idioma) { I18n.actual = idioma; },
  t(clave, datos = {}) { return clave; },             // PENDIENTE: devolver el texto del anexo
  dinero(centimos) { return centimos / 100 + " €"; }, // PENDIENTE: usar Intl
  numero(centimos) { return String(centimos / 100); },// PENDIENTE: "12,50" o "12.50"
  fecha(iso) { return iso; },                         // PENDIENTE: usar Intl
  meses() { return ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"]; }, // PENDIENTE
};
