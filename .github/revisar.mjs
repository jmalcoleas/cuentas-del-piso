// Revisión automática de las pull requests. No forma parte de la web que se entrega.
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";

const fallos = [];
const fallo = (texto) => { fallos.push(texto); console.log("✗ " + texto); };
const bien = (texto) => console.log("✓ " + texto);
const leer = (ruta) => readFileSync(ruta, "utf8");
const limpio = (texto) => String(texto).replace(/[  ]/g, " ").replace(/\s+/g, " ").trim();

// 1. Cada rama toca solo sus archivos
const PERMITIDOS = {
  3: ["js/i18n.js"], 4: ["js/datos.js"], 5: ["css/estilos.css"], 6: ["index.html", "js/app.js"],
  7: ["js/vista-gastos.js", "js/avisos.js"], 8: ["js/vista-saldos.js"], 9: ["js/vista-formulario.js"],
};
const rama = process.env.GITHUB_HEAD_REF || "";
const suyos = PERMITIDOS[(rama.match(/^(\d+)-/) || [])[1]];
if (suyos && process.env.GITHUB_BASE_REF) {
  const cambios = execFileSync("git", ["diff", "--name-only", `origin/${process.env.GITHUB_BASE_REF}...HEAD`], { encoding: "utf8" }).split("\n").filter(Boolean);
  const ajenos = cambios.filter((ruta) => !suyos.includes(ruta));
  if (ajenos.length) fallo(`La rama ${rama} cambia archivos que no son suyos: ${ajenos.join(", ")}`);
  else bien("Solo cambia sus archivos");
  for (const ruta of suyos) if (leer(ruta).includes("PENDIENTE")) fallo(`${ruta} todavía tiene partes marcadas como PENDIENTE`);
}

// 2. Normas del enunciado y sintaxis
const js = readdirSync("js").filter((n) => n.endsWith(".js")).map((n) => "js/" + n);
for (const ruta of js) {
  try { execFileSync("node", ["--check", ruta], { stdio: "pipe" }); }
  catch (error) { fallo(`Error de sintaxis en ${ruta}:\n${error.stderr}`); }
}
// Los archivos comparten el espacio de nombres: cada uno solo puede declarar su objeto.
const OBJETO = {
  "js/i18n.js": "I18n", "js/datos.js": "Datos", "js/avisos.js": "Avisos", "js/app.js": "App",
  "js/vista-gastos.js": "VistaGastos", "js/vista-saldos.js": "VistaSaldos", "js/vista-formulario.js": "VistaFormulario",
};
for (const ruta of js) {
  const nombres = [...leer(ruta).matchAll(/^(?:const|let|var|class|(?:async\s+)?function)\s+([\w$]+|[{[])/gm)].map((m) => m[1]);
  const extra = nombres.filter((n) => n !== OBJETO[ruta]);
  if (extra.length) fallo(`${ruta} declara ${extra.join(", ")} fuera de ${OBJETO[ruta]}. Mételo dentro, para no chocar con los archivos de los demás`);
}
for (const ruta of ["index.html", "css/estilos.css", ...js]) {
  const texto = leer(ruta);
  if (/(src|href)\s*=\s*["'](https?:)?\/\/|url\(\s*["']?(https?:)?\/\/|@import/i.test(texto)) fallo(`${ruta} carga recursos externos`);
  if (/type\s*=\s*["']module["']|\bfetch\s*\(|^\s*(import|export)\s/m.test(texto) && ruta !== "css/estilos.css") fallo(`${ruta} usa módulos o fetch, que no funcionan al abrir la web como archivo`);
  if (/\.innerHTML\s*\+?=\s*(?!\s*(""|''|``))/.test(texto)) fallo(`${ruta} usa innerHTML para escribir contenido: usa textContent`);
}

// 3. La web, en un navegador de verdad
const listo = (...nombres) => nombres.every((n) => !leer(`js/${n}.js`).includes("PENDIENTE"));
const navegador = await chromium.launch();
// "propios" son los archivos que comprueba la prueba. Si falla algo de otra persona, solo avisa.
async function probar(nombre, requisitos, propios, prueba) {
  const meToca = !suyos || !propios.length || propios.some((n) => suyos.includes(`js/${n}.js`));
  if (!listo(...requisitos)) { console.log(`– ${nombre}: se comprobará cuando estén terminados ${requisitos.join(", ")}`); return; }
  const contexto = await navegador.newContext({ locale: "es-ES", timezoneId: "Europe/Madrid" });
  const pagina = await contexto.newPage();
  pagina.setDefaultTimeout(4000);
  const errores = [];
  pagina.on("pageerror", (e) => errores.push(e.message));
  pagina.on("console", (m) => { if (m.type() === "error") errores.push(m.text()); });
  const igual = (que, real, esperado) => {
    if (JSON.stringify(real) !== JSON.stringify(esperado)) throw new Error(`${que}: sale ${JSON.stringify(real)} y debería salir ${JSON.stringify(esperado)}`);
  };
  try {
    await pagina.goto(pathToFileURL("index.html").href);
    await prueba(pagina, igual);
    if (errores.length) throw new Error("errores en la consola: " + [...new Set(errores)].join(" | "));
    bien(nombre);
  } catch (error) {
    const texto = `${nombre}: ${error.message.split("\n")[0]}${errores.length ? " | consola: " + errores[0] : ""}`;
    if (meToca) fallo(texto);
    else console.log(`::warning::No es de esta rama, avisa a José María. ${texto}`);
  }
  await contexto.close();
}
const ir = (p, vista) => p.click(`[data-ir="${vista}"]`);
const idioma = (p, codigo) => p.click(`[data-idioma="${codigo}"]`);
const texto = async (p, selector) => limpio(await p.locator(selector).innerText());

await probar("Se abre y cambia de pantalla e idioma sin errores", [], [], async (p, igual) => {
  for (const codigo of ["en-US", "es-ES"]) {
    await idioma(p, codigo);
    for (const vista of ["formulario", "saldos", "gastos"]) {
      await ir(p, vista);
      igual(`Pantalla ${vista} visible`, await p.locator("#vista-" + vista).isVisible(), true);
    }
  }
});

await probar("Textos y formatos", ["i18n"], ["i18n"], async (p, igual) => {
  const sacar = () => p.evaluate(`[I18n.dinero(123450), I18n.numero(1250), I18n.numero(123450), I18n.fecha("2026-12-05"), I18n.meses()[11], I18n.t("total", {importe: "X"})]`);
  igual("Español", (await sacar()).map(limpio), ["1.234,50 €", "12,50", "1234,50", "5 de diciembre de 2026", "diciembre", "Total: X"]);
  await idioma(p, "en-US");
  igual("Inglés", (await sacar()).map(limpio), ["€1,234.50", "12.50", "1234.50", "December 5, 2026", "December", "Total: X"]);
  const claves = "titulo gastos saldos anadir numGastos1 numGastos total pagadoPor sinGastos borrar deshacer restablecer obligatorios concepto importe ayudaImporte fecha dia mes anio quienPago elige guardar cancelar errConcepto errImporte errRango errFecha errPagador debe recibe enPaz quienPaga pago sinDeudas avisoGuardado avisoBorrado avisoRestablecido".split(" ");
  for (const codigo of ["es-ES", "en-US"]) {
    await idioma(p, codigo);
    const faltan = await p.evaluate((lista) => lista.filter((c) => { const t = I18n.t(c); return !t || t === c; }), claves);
    igual(`Textos que faltan en ${codigo}`, faltan, []);
  }
});

await probar("Datos y cálculos", ["datos"], ["datos"], async (p, igual) => {
  const pagos = () => p.evaluate("Datos.pagos().map((x) => [x.de, x.a, x.centimos])");
  igual("Pagos de ejemplo", await pagos(), [["dani", "ana", 32827], ["carla", "ana", 29827], ["bruno", "ana", 27968]]);
  igual("Orden de la lista", await p.evaluate("Datos.gastos().map((g) => g.concepto)"), ["Internet", "Compra", "Alquiler"]);
  igual("Leer importes", await p.evaluate(`["12,50", "12.50", "7", "10000", "", "0", "-3", "abc", "1.234", "1,234", "10000,01"].map((t) => Datos.leerImporte(t))`), [1250, 1250, 700, 1000000, null, null, null, null, null, null, null]);
  await p.evaluate(`window.antes = Datos.copia(); Datos.anadirGasto({concepto: "Cena", centimos: 1250, fecha: "2026-12-06", pagador: "dani"})`);
  igual("Total con la cena", await p.evaluate("Datos.total()"), 132560);
  igual("Lo que paga Dani con la cena", (await pagos())[0], ["dani", "ana", 31889]);
  await p.reload();
  igual("Se conserva al recargar", await p.evaluate("Datos.total()"), 132560);
  await p.evaluate(`window.antes = Datos.copia(); Datos.borrarGasto(Datos.gastos().find((g) => g.concepto === "Compra").id)`);
  igual("Total al borrar Compra", await p.evaluate("Datos.total()"), 127700);
  await p.evaluate("Datos.restaurar(window.antes)");
  igual("Total al deshacer", await p.evaluate("Datos.total()"), 132560);
  await p.evaluate("Datos.restablecer()");
  igual("Total al restablecer", await p.evaluate("Datos.total()"), 131310);
});

await probar("Lista de gastos, borrar y deshacer", ["i18n", "datos", "vista-gastos", "avisos"], ["vista-gastos", "avisos"], async (p, igual) => {
  const filas = p.locator("#gastos-lista > li");
  igual("Gastos en la lista", await filas.count(), 3);
  igual("Se ve el total", (await texto(p, "#gastos-total")).includes("1.313,10 €"), true);
  await filas.first().locator(".borrar").click();
  igual("Gastos después de borrar", await filas.count(), 2);
  await idioma(p, "en-US");
  igual("Aviso traducido", await texto(p, "#aviso-texto"), "Expense deleted.");
  await p.click("#aviso-deshacer");
  igual("Gastos después de deshacer", await filas.count(), 3);
  igual("Importe en inglés", (await texto(p, "#gastos-lista")).includes("€1,234.50"), true);
});

await probar("Saldos", ["i18n", "datos", "vista-saldos"], ["vista-saldos"], async (p, igual) => {
  await ir(p, "saldos");
  igual("Personas", await p.locator("#saldos-lista > li").count(), 4);
  igual("Pagos", await p.locator("#saldos-pagos > li").count(), 3);
  igual("Dani paga 328,27 €", (await texto(p, "#saldos-pagos > li:first-child")).includes("328,27 €"), true);
  await idioma(p, "en-US");
  igual("Saldos en inglés", (await texto(p, "#saldos-pagos > li:first-child")).includes("€328.27"), true);
});

await probar("Formulario: errores, idioma y guardar", ["i18n", "datos", "vista-formulario"], ["vista-formulario"], async (p, igual) => {
  await ir(p, "formulario");
  await p.fill("#concepto", "Cena");
  await p.selectOption("#pagador", { label: "Dani" });
  await p.click("#formulario button[type=submit]");
  igual("Error de importe", (await texto(p, "#error-importe")).includes("Escribe un importe"), true);
  igual("Foco en el importe", await p.evaluate("document.activeElement.id"), "importe");
  await idioma(p, "en-US");
  igual("Error traducido", (await texto(p, "#error-importe")).includes("Enter an amount"), true);
  await idioma(p, "es-ES");
  await p.fill("#importe", "12,50");
  await p.locator("#dia").selectOption({ label: "31" });
  await p.locator("#mes").selectOption({ index: 1 });
  await p.click("#formulario button[type=submit]");
  igual("Error de fecha con 31 de febrero", (await texto(p, "#error-fecha")).length > 0, true);
  await p.locator("#dia").selectOption({ label: "1" });
  await idioma(p, "en-US");
  igual("Datos al pasar a inglés", [await p.inputValue("#concepto"), await p.inputValue("#importe"), await texto(p, "#pagador option:checked"), await texto(p, "#mes option:checked")], ["Cena", "12.50", "Dani", "February"]);
  await p.click("#formulario button[type=submit]");
  igual("Vuelve a la lista", await p.locator("#vista-gastos").isVisible(), true);
  igual("Total guardado", await p.evaluate("Datos.total()"), 132560);
});

// 4. Accesibilidad: solo avisa, porque la prueba oficial se hace con WAVE
const contexto = await navegador.newContext();
const pagina = await contexto.newPage();
pagina.setDefaultTimeout(4000);
try {
  await pagina.goto(pathToFileURL("index.html").href);
  for (const vista of ["gastos", "formulario", "saldos"]) {
    await ir(pagina, vista);
    const { violations } = await new AxeBuilder({ page: pagina }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    for (const v of violations) console.log(`::warning::Accesibilidad en ${vista}: ${v.help} (${v.nodes[0].target})`);
  }
} catch (error) { console.log("::warning::No se pudo revisar la accesibilidad: " + error.message.split("\n")[0]); }
await navegador.close();

if (fallos.length) {
  for (const f of fallos) console.log("::error::" + f.replace(/\n/g, "%0A"));
  console.log(`\nHay ${fallos.length} fallo(s). Copia estas líneas a tu IA para que los corrija.`);
  process.exit(1);
}
console.log("\nTodo correcto.");
