// Dentro de la función que crea cada tarjeta:
const btnDup = document.createElement('button');
btnDup.type = 'button';
btnDup.textContent = 'Duplicar';
btnDup.dataset.accion = 'duplicar';
card.append(btnDup);
