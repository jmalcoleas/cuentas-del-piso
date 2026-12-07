const VistaSaldos = (() => {
  // Crea una tarjeta de la lista. Acepta textos y elementos.
  function tarjeta(...contenido) {
    const li = document.createElement("li");
    li.className = "tarjeta";
    li.append(...contenido);
    return li;
  }

    // Positivo: recibe. Negativo: debe. Cero: está en paz.
  function textoSaldo(centimos) {
    const strong = document.createElement("strong");
    if (centimos === 0) {
      strong.textContent = I18n.t("enPaz");
    } else {
      const clave = centimos < 0 ? "debe" : "recibe";
      strong.className = clave;
      // Math.abs quita el signo: se lee «Debe 328,27 €», no «Debe -328,27 €».
      strong.textContent = I18n.t(clave, { importe: I18n.dinero(Math.abs(centimos)) });
    }
    return strong;
  }

  function dibujar() {
    const personas = Datos.personas();
    const saldos = Datos.saldos();
    const pagos = Datos.pagos();
    const nombre = (id) => personas.find((persona) => persona.id === id).nombre;

    // replaceChildren borra lo anterior y pone las tarjetas nuevas.
    document.getElementById("saldos-lista").replaceChildren(
      ...personas.map((persona) => {
        const saldo = saldos.find((s) => s.persona === persona.id);
        return tarjeta(persona.nombre, " ", textoSaldo(saldo ? saldo.centimos : 0));
      }));

    const tarjetasPagos = pagos.map((pago) => tarjeta(I18n.t("pago", {
      de: nombre(pago.de),
      a: nombre(pago.a),
      importe: I18n.dinero(pago.centimos),
    })));
    if (pagos.length === 0) tarjetasPagos.push(tarjeta(I18n.t("sinDeudas")));
    document.getElementById("saldos-pagos").replaceChildren(...tarjetasPagos);
  }

  return {
    iniciar() {}, // Esta pantalla no tiene botones que preparar.
    mostrar: dibujar,
    traducir: dibujar,
  };
})();