export function aplicarVoto(btn, { votos, activo }) {
  btn.dataset.votos = votos;
  btn.classList.toggle('activo', activo);
  btn.textContent = `⭐ ${votos}`;
}

// Al crear la tarjeta:
const btnVoto = document.createElement('button');
btnVoto.type = 'button';
btnVoto.className = 'btn-voto';
btnVoto.dataset.accion = 'destacar';
aplicarVoto(btnVoto, { votos: inc.votos ?? 0, activo: Boolean(inc.destacada) });
card.append(btnVoto);
