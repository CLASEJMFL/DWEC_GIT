# Ejercicio 15 · Exportación y descarga de informe con Blob

**Dónde se integra:** src/ui/exportCsv.js y src/main.js

El CSV se genera en memoria, se envuelve en un `Blob`, se crea un enlace temporal con `download="incidencias.csv"` y se libera con `URL.revokeObjectURL`.

**Archivos de esta carpeta:** `main.fragmento.js`, `index.fragmento.html`, `exportCsv.js`
