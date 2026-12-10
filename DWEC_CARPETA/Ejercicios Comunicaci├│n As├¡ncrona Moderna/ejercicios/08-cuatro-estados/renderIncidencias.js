export function pintarSkeletons(contenedor, cantidad = 3) {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < cantidad; i++) {
    const card = document.createElement('article');
    card.className = 'card skeleton';
    card.innerHTML = '<div class="sk-linea"></div><div class="sk-linea"></div>';
    frag.append(card);
  }
  contenedor.replaceChildren(frag);
}

export function pintarVacio(contenedor, texto = 'No hay incidencias que coincidan.') {
  const p = document.createElement('p');
  p.textContent = texto;
  contenedor.replaceChildren(p);
}

export function pintarError(contenedor, texto) {
  const p = document.createElement('p');
  p.textContent = `⚠ ${texto}`;
  contenedor.replaceChildren(p);
}
