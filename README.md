# Cuentas del piso

Práctica final de Interfaz Persona-Máquina (UCAM, curso 2026/27). Web para repartir los gastos de un piso de cuatro personas.

## Cómo verla

Descarga el proyecto y abre `index.html` en el navegador. No hay que instalar nada y funciona sin conexión.

## Qué hace

- Añadir un gasto y borrarlo, con opción de deshacer.
- Calcular quién debe a quién, con una barra por persona.
- Cambiar entre español e inglés, también las fechas y los importes.
- Cambiar entre modo claro y oscuro.

Los datos se guardan solo en el navegador. Las personas y los gastos de ejemplo son ficticios.

## Archivos

| Archivo | Contenido | Responsable |
|---|---|---|
| `index.html`, `js/app.js` | Estructura, menú, cambio de idioma y modo oscuro | José María |
| `js/vista-saldos.js` | Saldos y barras | José María |
| `js/i18n.js` | Textos y formatos en los dos idiomas | Sergio |
| `js/vista-gastos.js`, `js/avisos.js` | Lista de gastos y avisos | Sergio |
| `js/datos.js` | Datos y cálculos | Mario |
| `css/estilos.css` | Estilos | Pablo |
| `js/vista-formulario.js` | Formulario | Pablo |

Está hecha solo con HTML, CSS y JavaScript, sin bibliotecas. Hemos usado IA como ayuda para programar.

El plan de trabajo, el diseño y las pruebas están en `PLAN.md`.
