// Dentro de la función que crea cada tarjeta:
const sel = document.createElement('select');
sel.dataset.accion = 'prioridad';
for (const p of ['Baja', 'Media', 'Alta']) sel.append(new Option(p, p));
sel.value = inc.prioridad;
card.append(sel);
