# Cuentas del piso: plan de trabajo

Práctica final de Interfaz Persona-Máquina · Entrega: viernes 11 de diciembre de 2026, antes de las 12:00

**Si eres una persona, no hace falta que leas esto.** Pásale este documento a tu IA con este mensaje, cambiando la letra:

```
Soy la persona A. Lee el documento entero y sigue el apartado 1.
Dime cuál es mi primera tarea y guíame paso a paso.
```

## 1. Instrucciones para la IA

Ayudas a un estudiante de un grupo de cuatro. Probablemente no ha leído este documento.

1. Si no sabes qué letra tiene (A, B, C o José María), pregúntasela. Haz solo las issues y las tareas de esa persona.
2. Pregunta qué tiene ya hecho y sigue por lo primero que le quede en el apartado 3, por orden de fecha límite. Trabaja en una sola cada vez.
3. Si no tiene configurado VS Code, empieza por el apartado 4. Da instrucciones cortas, de una en una, diciendo dónde hay que pulsar.
4. Antes de tocar un archivo, comprueba que está en su rama y no en `main`. El nombre de la rama aparece abajo a la izquierda en VS Code.
5. Modifica solo los archivos de su issue. Si hace falta cambiar otro, dile que avise al dueño.
6. Antes de programar, pide el contenido actual de `index.html` y de los archivos de la issue si no puedes verlos.
7. Respeta los nombres de las funciones, los `id` y las clases. Usa solo HTML, CSS y JavaScript: sin bibliotecas, sin `type="module"`, sin `fetch` y sin recursos externos. La web se abre como archivo local.
8. Entrega el archivo completo, no trozos sueltos, con comentarios breves en español. Explícale en tres frases qué hace, porque tendrá que contarlo en el vídeo.
9. Al terminar, comprueba con él la columna «Hecho cuando» y guíale para hacer el commit y la *pull request*.
10. No inventes resultados de pruebas. Los usuarios y los gastos son ficticios; los resultados se apuntan después de hacer cada prueba.
11. No añadas funciones que no estén aquí.
12. Cuando termines un archivo, no dejes en él la palabra PENDIENTE: la revisión automática lo da por incompleto.

## 2. El proyecto

Una web para repartir los gastos de un piso de cuatro personas. Se entregan **el código, la presentación y un vídeo** de 10 minutos como máximo.

Para llegar a tiempo, la web hace solo esto: añadir un gasto, borrarlo (con «Deshacer») y ver quién debe a quién, con una barra por persona, en español e inglés y en modo claro u oscuro. Todos los gastos se dividen entre los cuatro. **No hay** edición, pagos, diálogos, usuarios ni servidor.

| | Persona A | Persona B | Persona C | José María |
|---|---|---|---|---|
| **Código** | Textos, lista y avisos | Datos y cálculos | Estilos y formulario | Menú, cambio de idioma, saldos, barras y modo oscuro |
| **Pruebas** | Idioma | Tareas y heurísticas | Teclado y WAVE | Integración |
| **Además** | Montar el vídeo | Bocetos, capturas y juntar la presentación | Capturas de WAVE | GitHub, issues, revisar las *pull requests* y entregar |
| **Issues** | 3, 7 y 12 | 4 y 13 | 5, 9 y 14 | 6, 8, 22 y 26 |
| **Horas estimadas** | 4,75 | 4,75 | 4,75 | 5,75 |

## 3. Issues de la web (en GitHub)

Cada uno trabaja a la hora que pueda: lo que importa es la fecha límite. Son entre una y dos horas al día; el jueves, algo más.

**Estado el lunes 7 a las 18:15.** Hechas: 3, 5, 6, 7, 8, 9, 22 y 26. Por hacer: la 4 y, cuando esté en `main`, las pruebas (12, 13 y 14). Hasta entonces la web no guarda ni borra gastos, y los saldos son provisionales.

| N.º | Quién | Issue y archivos | Rama | Horas | Límite | Hecho cuando |
|---|---|---|---|---|---|---|
| 3 | A | Textos y formatos: `js/i18n.js` | `3-textos` | 1 | Mar 8, noche | 123450 sale como 1.234,50 € y €1,234.50, y están todos los textos del anexo |
| 4 | B | Datos y cálculos: `js/datos.js` | `4-datos` | 1 | Mar 8, noche | Con los datos de ejemplo, Dani paga 328,27 € a Ana |
| 5 | C | Estilos: `css/estilos.css` | `5-estilos` | 1,25 | Mar 8, noche | Cumple la guía de estilo y no se corta a 320 px de ancho |
| 6 | José María | Menú y cambio de idioma: `index.html` y `js/app.js` | `6-menu` | 0,25 | Mar 8, noche | Cambia de pantalla e idioma sin recargar, y José María sabe explicar el código |
| 7 | A | Lista de gastos y avisos: `js/vista-gastos.js` y `js/avisos.js` | `7-lista` | 1 | Mié 9, 18:00 | Funcionan la lista, el total, borrar, deshacer y restablecer |
| 8 | José María | Saldos: `js/vista-saldos.js` | `8-saldos` | 0,75 | Mié 9, 18:00 | Se ven los saldos y los pagos en los dos idiomas |
| 9 | C | Formulario: `js/vista-formulario.js` | `9-formulario` | 1,25 | Mié 9, 18:00 | Guarda, muestra errores y no pierde datos al cambiar de idioma |
| 22 | José María | Barras en los saldos: `js/vista-saldos.js` y `css/estilos.css` | `22-barras` | 1 | Mié 9, 18:00 | La barra del saldo mayor ocupa todo el ancho, las demás son proporcionales y no se corta a 320 px |
| 26 | José María | Modo oscuro: `index.html`, `js/app.js`, `css/estilos.css` y `js/i18n.js` | `26-modo-oscuro` | 0,5 | Mié 9, 18:00 | Se cambia con ratón y teclado, se recuerda al volver a abrir y el texto se lee bien en los dos modos |
| 12 | A | Pruebas de idioma: P10 y P11 | – | 0,5 | Jue 10, 15:00 | Filas rellenas con resultados reales |
| 13 | B | Pruebas de tareas y heurísticas: P1–P6 y P12 | – | 1 | Jue 10, 15:00 | Filas rellenas con resultados reales |
| 14 | C | Pruebas de teclado y WAVE: P7–P9 | – | 1 | Jue 10, 15:00 | Filas rellenas con resultados reales y capturas de WAVE |

La descripción de cada issue en GitHub detalla todos los pasos. Los números que faltan no se usan.

- Las issues las crea y las asigna José María. Si necesitas una nueva, pídesela.
- La 4 es la única de código que queda. Solo cambia `js/datos.js`, así que no choca con nada.
- Las pruebas (12 a 14) empiezan cuando la 4 está en `main`. Se hacen a la vez.
- Si alguien no llega a una fecha, avisa ese mismo día en el grupo.
- Si una prueba falla, José María abre una issue nueva para el dueño del archivo. Se corrige antes de grabar.

### Tareas fuera de GitHub

| Tarea | Quién | Horas | Límite |
|---|---|---|---|
| Configurar VS Code (apartado 4) y mirar el diseño (apartado 5) | Todos | 0,25 | Lun 7, noche |
| Dibujar a mano las tres pantallas y subir las fotos a la carpeta compartida | B | 0,75 | Mar 8, noche |
| Hacer sus diapositivas (apartado 8); B las junta y las exporta a PDF | Todos | 0,25–1,25 | Jue 10, 18:00 |
| Grabar el vídeo (apartado 8) | Todos | 0,5 | Jue 10, 20:00 |
| Montar el vídeo: menos de 10 minutos | A | 0,75 | Jue 10, noche |
| Entregar (apartado 9) | José María | 0,25 | Vie 11, 12:00 |

## 4. VS Code y GitHub

### Configurarlo (una sola vez)

1. Instalar [Git](https://git-scm.com/downloads) y [VS Code](https://code.visualstudio.com), y reiniciar VS Code. En Git sirven las opciones por defecto.
2. Tener cuenta en GitHub y aceptar la invitación al repositorio, que llega por correo.
3. En VS Code, abrir *Terminal → New Terminal* y escribir esto con tus datos:

```
git config --global user.name "Tu nombre"
git config --global user.email "el-correo-de-tu-cuenta-de-github"
```

4. Pulsar el icono de la cuenta (abajo a la izquierda) e iniciar sesión con GitHub. Si no aparece la opción, VS Code la pedirá al clonar.
5. Pulsar `Ctrl+Mayús+P`, escribir **Git: Clone**, elegir *Clone from GitHub* y buscar `cuentas-del-piso`. Guardarlo en una carpeta que no esté en OneDrive y pulsar *Open*.
6. Aceptar la extensión recomendada, **GitHub Pull Requests**.
7. Abrir `index.html` con doble clic desde el explorador de archivos. Hasta que esté la issue 4 no se guardan ni se borran gastos: es normal.

### Cada vez que trabajes

**Nunca se trabaja en `main`.** Cada issue se hace en una rama propia, que pasa a `main` cuando José María aprueba la *pull request*.

1. **Actualizar.** Pulsar el nombre de la rama (abajo a la izquierda), elegir `main` y pulsar el botón de sincronizar que está al lado.
2. **Crear la rama.** Pulsar otra vez el nombre de la rama, elegir *Create new branch* y llamarla con el número y el tema: `3-textos`. Si el nombre no empieza por el número, la revisión automática no comprueba qué archivos cambias.
3. **Programar** y guardar con `Ctrl+S`. Probar en el navegador con `F5` y mirar que no haya errores en la consola (`F12`).
4. **Commit.** En *Source Control* (`Ctrl+Mayús+G`), pulsar `+` solo en tus archivos, escribir qué has hecho y pulsar *Commit*.
5. **Subir.** Pulsar *Publish Branch*. Si la rama ya estaba subida, *Sync Changes*.
6. **Abrir la *pull request*.** En la web de GitHub, pulsar *Compare & pull request*, escribir `Closes #3` en la descripción, con el número de tu issue, y pulsar *Create pull request*.
7. **Esperar la revisión automática**, unos dos minutos. Si sale una ✗ roja, pulsar *Details*, copiar el mensaje a la IA, corregirlo en la misma rama y repetir los pasos 4 y 5.
8. **Avisar a José María** cuando salga la ✓ verde. Si pide un cambio, se corrige igual.

Si VS Code avisa de que `main` está protegida, no has hecho nada mal: crea la rama que te propone y sigue.

### Qué revisa José María en cada *pull request*

José María también trabaja en ramas y abre *pull requests*; las suyas las mira cualquiera de los otros tres.

- La revisión automática está en verde. Comprueba que solo cambian los archivos de la issue, que no hay errores y que los cálculos, los formatos y el formulario funcionan.
- La web se abre sin errores en la consola y se cumple «Hecho cuando».
- Si está bien: *Files changed → Submit review → Approve → Submit review*, después *Squash and merge* y *Delete branch*.

## 5. Diseño

### Usuarios (perfiles ficticios)

| | Lucía, 21 años | Tom, 22 años |
|---|---|---|
| **Situación** | Estudia Enfermería y comparte piso con tres personas | Estadounidense, de intercambio en Murcia |
| **Rol** | Apunta los gastos y lleva las cuentas | Consulta cuánto debe |
| **Problema** | Busca importes en el chat y rehace las sumas | Confunde nuestras fechas y decimales |

**Contexto de uso:** en casa o en el supermercado, con el móvil, de pie y con prisa; a veces, con el portátil. Por eso hay pocos campos, botones grandes y mucho contraste, y funciona sin conexión.

### Requisitos y tareas

| N.º | La web debe |
|---|---|
| R1 | Mostrar los gastos, del más reciente al más antiguo, y el total |
| R2 | Permitir añadir un gasto |
| R3 | Permitir borrar un gasto y deshacerlo |
| R4 | Calcular quién debe a quién, al céntimo |
| R5 | Conservar los datos al cerrar el navegador |
| R6 | Explicar cada error junto a su campo |
| R7 | Poder usarse solo con teclado y tener un contraste mínimo de 4,5:1 |
| R8 | Cambiar entre español e inglés sin perder lo escrito |

Las barras de los saldos y el modo oscuro son mejoras añadidas durante el desarrollo, no requisitos.

| Tarea | Resultado esperado |
|---|---|
| T1. Añadir un gasto | Aparece en la lista con un aviso, y cambian el total y los saldos |
| T2. Borrar un gasto por error y recuperarlo | Desaparece y vuelve al pulsar «Deshacer» |
| T3. Saber quién debe a quién | Se lee cuánto paga cada persona y a quién |

### Bocetos

Son el modelo para los dibujos a mano. La web cambia tres cosas: en el móvil, los botones del menú van uno debajo de otro; cada saldo lleva una barra (issue 22), y junto a los idiomas hay un interruptor de modo oscuro (issue 26).

![Bocetos de las tres pantallas](docs/bocetos.png)

### Guía de estilo

La imagen muestra el modo claro. Los colores del oscuro están en la tabla.

![Colores, letra, botones y campos](docs/guia-estilo.png)

| Elemento | Norma |
|---|---|
| Colores, modo claro | Fondo #F3F5F6, tarjetas #FFFFFF, texto #1F2933, secundario #52606D, principal #0B5563, «debe» y foco #8A4B00, error y borrar #B3261E, bordes #6B7780 |
| Colores, modo oscuro | Fondo #12181D, tarjetas #1C252C, texto #EEF2F5, secundario #B4C0CA, principal #7CCBDA, «debe» y foco #F2B56B, error y borrar #FFA198, bordes #84929E |
| Letra | `system-ui, "Segoe UI", Roboto, Arial, sans-serif`; texto 16 px, título 28 px, secciones 22 px, ayudas 14 px; interlineado 1,5 |
| Medidas | Botones y campos de 48 px de alto, esquinas de 8 px, espacios múltiplos de 8; formulario hasta 480 px y página hasta 960 px |
| Foco | `outline` de 3 px en el color de «debe» y foco, separado 2 px, en todos los controles |
| Señales | Nunca solo color: los saldos dicen «Debe» o «Recibe», y los errores llevan ⚠ y texto |

## 6. Qué hace cada archivo

Los importes van siempre en **céntimos enteros** y las fechas, como `2026-12-05`. `index.html` y `js/app.js` ya funcionan; son de José María. Todas las vistas tienen `iniciar()`, `mostrar()` y `traducir()`, y las llama `app.js`. Lo que escribe el usuario se pinta con `textContent`, nunca con `innerHTML`.

**Para no chocar con los demás:** cada archivo JavaScript declara fuera de todo **un solo nombre**, el de su objeto (`I18n`, `Datos`, `Avisos`…). Las constantes y funciones auxiliares van dentro, así: `const Datos = (() => { /* auxiliares */ return { /* funciones acordadas */ }; })();`. En `localStorage` se usan las claves `ipm-idioma` (A), `ipm-gastos` (B) e `ipm-tema` (José María).

### Persona A

```
I18n.idioma()              "es-ES" o "en-US"; al abrir, el último usado
I18n.cambiar(idioma)       lo guarda en localStorage
I18n.t("total", {importe}) texto del anexo en el idioma actual, con sus datos
I18n.dinero(123450)        "1.234,50 €" / "€1,234.50"
I18n.numero(1250)          "12,50" / "12.50", sin separador de miles
I18n.fecha("2026-12-05")   "5 de diciembre de 2026" / "December 5, 2026"
I18n.meses()               los 12 meses en el idioma actual
Avisos.mostrar("avisoBorrado", deshacer)   la función deshacer es opcional
Avisos.ocultar()   Avisos.traducir()
```

- `i18n.js`: usa `Intl.NumberFormat` con `useGrouping: "always"` para que salga el punto de los miles en español. Crea las fechas con año, mes y día, no con `new Date("2026-12-05")`, para no perder un día.
- `avisos.js`: escribe en `#aviso-texto` y muestra `#aviso-deshacer` solo si recibe la función. Al deshacer, el aviso se oculta.
- `vista-gastos.js`: rellena `#gastos-total` y `#gastos-lista`. Cada gasto es un `<li class="tarjeta">` con `<strong>` para el concepto, `<span class="importe">`, `<span class="detalle">` (quién pagó y fecha) y `<button class="borrar">` con `aria-label` («Borrar: Internet»).
- Para borrar o restablecer: guarda `Datos.copia()`, haz el cambio, vuelve a dibujar y muestra el aviso. Deshacer llama a `Datos.restaurar(copia)` y vuelve a dibujar. Después de borrar y de deshacer, el foco va al título de la pantalla.

### Persona B

```
Datos.personas()            [{id: "ana", nombre: "Ana"}, ...]: Ana, Bruno, Carla y Dani
Datos.gastos()              [{id, concepto, centimos, fecha, pagador}], el más reciente primero
Datos.anadirGasto({concepto, centimos, fecha, pagador})
Datos.borrarGasto(id)
Datos.total()               en céntimos
Datos.saldos()              [{persona: "ana", centimos: 90622}]: positivo recibe, negativo debe
Datos.pagos()               [{de: "dani", a: "ana", centimos: 32827}]
Datos.leerImporte("12,50")  1250; devuelve null si no es válido
Datos.copia()   Datos.restaurar(copia)   Datos.restablecer()
```

- `datos.js`: guarda en `localStorage` después de cada cambio. La primera vez carga los datos de ejemplo del apartado 7.
- Reparto: cada gasto se divide entre cuatro. Si sobran céntimos, se suman de uno en uno a Ana, Bruno, Carla y Dani, por ese orden.
- Pagos: quien más debe paga a quien más recibe, hasta que todos quedan a cero.
- `leerImporte`: admite coma o punto como decimal y dos decimales como máximo, sin separador de miles. Debe ser mayor que 0 y no superar 10.000 €.

### Persona C

- `estilos.css`: aplica la guía a las clases de `index.html` (`cabecera`, `idiomas`, `menu`, `aviso`, `tarjetas`, `campo`, `ayuda`, `error`, `fecha`, `principal`) y a las que crean las vistas (`tarjeta`, `importe`, `detalle`, `borrar`, `debe`, `recibe`). El botón activo se marca con `[aria-current="page"]` y `[aria-pressed="true"]`; el campo con error, con `[aria-invalid="true"]`. Quita el foco visible solo en los `h2`.
- `vista-formulario.js`: `iniciar()` prepara los botones. `mostrar()` vacía el formulario y pone la fecha de hoy, los años actual y anterior y «Elige una persona».
- Al guardar, comprueba los campos en orden:

| Campo | Error (clave) |
|---|---|
| `#concepto` | Vacío: `errConcepto` |
| `#importe` | Vacío: `errImporte`. `Datos.leerImporte` devuelve null: `errRango` |
| `#dia`, `#mes`, `#anio` | La fecha no existe, como el 31 de febrero: `errFecha` |
| `#pagador` | Sin elegir: `errPagador` |

- Cada error se escribe en su `<p class="error">`, marca el campo con `aria-invalid="true"` y el foco va al primero. Al volver a guardar se borran los anteriores.
- Si todo está bien: `Datos.anadirGasto(...)`, `App.ir("gastos")` y `Avisos.mostrar("avisoGuardado")`. Cancelar vuelve a Gastos.
- `traducir()` **no vacía nada**: cambia los meses y la opción «Elige una persona» manteniendo lo elegido, vuelve a escribir los errores visibles y, si el importe es válido, lo reescribe con `I18n.numero()`.

### José María

- `index.html` y `app.js`: menú, cambio de pantalla y cambio de idioma. Ya funcionan; hay que repasarlos, probarlos con el teclado y saber explicarlos.
- `vista-saldos.js`: rellena `#saldos-lista` con `<li class="tarjeta">`: nombre y `<strong class="debe">` o `<strong class="recibe">`. En `#saldos-pagos`, un `<li class="tarjeta">` por pago. Si no hay pagos, muestra `sinDeudas`. Los nombres salen de `Datos.personas()` y los importes, de `I18n.dinero()`. `mostrar()` y `traducir()` hacen lo mismo: volver a dibujar.
- Barras (issue 22): debajo de cada persona, una barra proporcional a su saldo sin signo, con el color de «Debe» o «Recibe». La del saldo mayor ocupa todo el ancho; si el saldo es 0, no hay barra. Lleva `aria-hidden="true"`, porque el texto ya da el importe. Los estilos van en `estilos.css`; José María avisa a C.
- Modo oscuro (issue 26): el botón `#tema` es un interruptor (`role="switch"`). `App.ponerTema()` escribe `data-tema` en `<html>`, y `estilos.css` cambia los valores de los colores sin cambiar sus nombres. La primera vez usa la preferencia del dispositivo; después, lo último que eligió el usuario. También toca `estilos.css` (C) e `i18n.js` (A): José María les avisa.

## 7. Pruebas

**Datos de ejemplo:** Alquiler, 1.234,50 €, Ana, 1 de diciembre de 2026 · Compra, 48,60 €, Bruno, 3 de diciembre · Internet, 30,00 €, Carla, 5 de diciembre. Hay que restablecerlos antes de cada prueba.

Cada uno rellena sus filas **en su diapositiva**, no en este archivo: B en la 8, C en la 9 y A en la 10.

| Tarea o requisito | Pasos | Resultado esperado | Resultado observado | ¿Pasa? | Corrección aplicada |
|---|---|---|---|---|---|
| P1. T1 (R1, R2) | Añadir «Cena», 12,50 €, paga Dani | Total 1.325,60 €; Dani paga 318,89 € | | | |
| P2. T2 (R3) | Borrar Compra y deshacer | Total 1.264,50 €; después, 1.313,10 € | | | |
| P3. T3 (R4) | Abrir Saldos | Pagan a Ana: Dani 328,27 €, Carla 298,27 € y Bruno 279,68 € | | | |
| P4. R5 | Añadir un gasto, cerrar el navegador y abrirlo | El gasto sigue ahí | | | |
| P5. R6 | Guardar sin importe | Error junto al campo; lo demás no se borra | | | |
| P6. R6 | Elegir 31 de febrero y guardar | Error de fecha; no se guarda | | | |
| P7. R7 | Hacer T1 solo con el teclado | Se completa y el foco siempre se ve | | | |
| P8. R7 | WAVE en la pantalla Gastos, en modo claro y en oscuro | 0 errores, también de contraste | | | |
| P9. R7 | WAVE en el formulario con errores visibles, en modo claro y en oscuro | 0 errores, también de contraste | | | |
| P10. R8 | Escribir «Cena» y 12,50, elegir diciembre y pasar a inglés | Textos en inglés, 12.50, December y datos conservados | | | |
| P11. R8 | Con un error visible, pasar a inglés; después, abrir la lista | Error traducido; el alquiler sale como €1,234.50 | | | |
| P12. Usabilidad | Revisar la web con tres heurísticas | Ningún problema grave sin corregir | | | |

- **Heurísticas de Nielsen (B):** 1, visibilidad del estado; 3, control y libertad; 9, ayudar a reconocer y corregir errores. A cada problema se le pone una gravedad de 0 a 4.
- **WAVE:** instalar la extensión desde wave.webaim.org/extension y activar en ella el acceso a archivos locales.
- **Si algo falla:** captura, corrección y prueba repetida. El fallo se queda en la tabla.

## 8. Presentación y vídeo

La presentación es un PowerPoint compartido en OneDrive. El vídeo dura unos 8 minutos.

| Minuto | Habla | Qué explica | Se ve |
|---|---|---|---|
| 0:00–1:00 | A | Problema, usuarios y contexto | Diapositivas 1–2 |
| 1:00–2:00 | B | Requisitos, tareas y bocetos | Diapositivas 3–4 |
| 2:00–3:00 | C | Guía de estilo, con el modo claro y el oscuro | Diapositiva 5 |
| 3:00–4:15 | José María | GitHub, reparto y uso de la IA | Diapositiva 6 |
| 4:15–5:15 | B | Demostración: añadir, ver saldos, borrar y deshacer | Web y diapositiva 8 |
| 5:15–6:30 | C | Añadir un gasto sin ratón, provocar un error y pasar WAVE | Web y diapositiva 9 |
| 6:30–7:15 | A | Cambiar de idioma a mitad del formulario | Web |
| 7:15–8:00 | A | Resultados, fallos corregidos y conclusiones | Diapositiva 10 |

| Hace | Diapositivas |
|---|---|
| A | 1. Portada y problema · 2. Usuarios y contexto · 10. Idioma (P10 y P11) y conclusiones |
| B | 3. Requisitos y tareas · 4. Bocetos a mano · 7. Capturas de la web en español e inglés · 8. Pruebas de tareas y heurísticas (P1–P6 y P12) |
| C | 5. Guía de estilo · 9. Accesibilidad (P7–P9) |
| José María | 6. Desarrollo: GitHub, reparto y uso de la IA |

La tabla de pruebas va con sus seis columnas. Si no se lee, se parte en dos diapositivas.

**Ideas para el guion.** Cada uno lo cuenta con sus palabras:

- **A, inicio:** en un piso cada uno paga cosas distintas y nadie sabe quién debe a quién. Los perfiles de Lucía y Tom son ficticios.
- **B, diseño:** ocho requisitos y tres tareas. En los bocetos, el menú no cambia de sitio y cada gasto va en su tarjeta, por proximidad y región común.
- **C, estilo:** pocos colores, sin combinar rojo y verde, contraste de más de 4,5:1 y ningún dato que dependa solo del color.
- **José María, desarrollo:** una rama por issue (salvo la 5 y la 9, que fueron juntas), un responsable por archivo y todo revisado antes de llegar a `main`. La IA preparó una propuesta de diseño, que el grupo revisó, y ayudó a programar. Contar un fallo real que hubo que corregir: al guardar el formulario vacío, Concepto e Importe no se ponían en rojo; se vio al revisar la *pull request* #21.
- **A, cierre:** cuántas pruebas pasaron a la primera y qué se corrigió. Limitaciones: los datos se guardan en un solo navegador y no se ha probado con usuarios reales.

**Grabación:** reunión de Teams con las cuatro cámaras encendidas; comparte pantalla quien habla. Se graba en ocho cortes, uno por fila. Si alguien no puede a esa hora, graba su parte antes, con cámara y pantalla.

## 9. Entrega (José María)

- **Código:** un ZIP con `index.html`, `css` y `js`, abierto antes en otro ordenador.
- **Presentación:** el PDF, con los cuatro nombres, el diseño, las capturas y la tabla de pruebas.
- **Vídeo:** menos de 10 minutos. Si es un enlace, se abre en una ventana de incógnito.

## Anexo. Textos

Donde hay varias claves separadas por « · », los textos van en el mismo orden.

| Clave | Español | Inglés |
|---|---|---|
| titulo | Cuentas del piso | Apartment Expenses |
| modoOscuro | Modo oscuro | Dark mode |
| gastos · saldos | Gastos · Saldos | Expenses · Balances |
| anadir | Añadir gasto | Add expense |
| numGastos1 · numGastos | 1 gasto · {n} gastos | 1 expense · {n} expenses |
| total | Total: {importe} | Total: {importe} |
| pagadoPor | Pagó {nombre} | Paid by {nombre} |
| sinGastos | Todavía no hay gastos. Añade el primero. | No expenses yet. Add the first one. |
| borrar · deshacer | Borrar · Deshacer | Delete · Undo |
| restablecer | Restablecer datos de ejemplo | Reset sample data |
| obligatorios | Todos los campos son obligatorios. | All fields are required. |
| concepto · importe | Concepto · Importe en euros | Description · Amount in euros |
| ayudaImporte | Ejemplo: 12,50 | Example: 12.50 |
| fecha · dia · mes · anio | Fecha · Día · Mes · Año | Date · Day · Month · Year |
| quienPago · elige | Quién pagó · Elige una persona | Who paid · Choose a person |
| guardar · cancelar | Guardar gasto · Cancelar | Save expense · Cancel |
| errConcepto | Escribe un concepto, por ejemplo «Cena». | Enter a description, such as “Dinner”. |
| errImporte | Escribe un importe, por ejemplo 12,50. | Enter an amount, such as 12.50. |
| errRango | Escribe un número mayor que 0, hasta 10000, con dos decimales como máximo. | Enter a number greater than 0, up to 10000, with no more than two decimals. |
| errFecha | Esa fecha no existe. Revisa el día y el mes. | That date doesn't exist. Check the day and month. |
| errPagador | Elige quién pagó. | Choose who paid. |
| debe · recibe · enPaz | Debe {importe} · Recibe {importe} · En paz | Owes {importe} · Gets back {importe} · Settled up |
| quienPaga | Quién paga a quién | Who pays whom |
| pago | {de} paga {importe} a {a} | {de} pays {a} {importe} |
| sinDeudas | No hay deudas pendientes. | No outstanding debts. |
| avisoGuardado · avisoBorrado | Gasto guardado. · Gasto borrado. | Expense saved. · Expense deleted. |
| avisoRestablecido | Datos restablecidos. | Data reset. |
