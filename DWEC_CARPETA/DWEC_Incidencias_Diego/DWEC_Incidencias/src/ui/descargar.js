// src/ui/descargar.js
// Descarga un archivo generado en el navegador usando Blob

export function descargarArchivo(nombre, contenido, tipoMime) {
  const blob = new Blob([contenido], { type: tipoMime });
  const url = URL.createObjectURL(blob); // URL temporal que apunta al Blob en memoria

  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = nombre;
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();

  // Liberar la memoria: sin esto la URL queda viva hasta cerrar la pestaña
  setTimeout(() => URL.revokeObjectURL(url), 0);
}