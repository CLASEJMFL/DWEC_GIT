# Ejercicio 27 · Renderizado masivo sin reflows con DocumentFragment

**Dónde se integra:** src/ui/renderTabla.js, scripts/seed500.js e index.html

Las 500 filas se construyen dentro de un `DocumentFragment` (fuera del DOM) y se insertan con `tbody.replaceChildren(fragmento)`: **un solo reflow** en lugar de 500.

Para generar el lote de prueba: `node seed500.js` (modifica el `db.json` de la carpeta donde se ejecute).

**Archivos de esta carpeta:** `index.fragmento.html`, `main.fragmento.js`, `renderTabla.js`, `seed500.js`
