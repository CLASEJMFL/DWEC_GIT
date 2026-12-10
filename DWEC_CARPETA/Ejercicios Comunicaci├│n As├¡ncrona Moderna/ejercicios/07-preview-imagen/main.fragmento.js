const preview = document.querySelector('#previewAdjunto');
let urlTemporal = null;

function liberarPreview() {
  if (urlTemporal) URL.revokeObjectURL(urlTemporal);
  urlTemporal = null;
  preview.hidden = true;
}

document.querySelector('#adjunto').addEventListener('change', e => {
  liberarPreview();
  const fichero = e.target.files[0];
  if (!fichero) return;
  if (!fichero.type.startsWith('image/')) {
    alert('El adjunto debe ser una imagen');
    e.target.value = '';
    return;
  }
  urlTemporal = URL.createObjectURL(fichero);
  preview.src = urlTemporal;
  preview.hidden = false;
});

// En el submit del formulario, una vez enviado:  liberarPreview();
