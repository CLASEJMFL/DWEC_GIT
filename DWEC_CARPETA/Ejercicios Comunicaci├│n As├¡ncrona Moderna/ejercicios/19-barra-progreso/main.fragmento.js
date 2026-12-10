const barra = document.querySelector('#barraProgreso');
await crear(datos, pct => { barra.style.width = `${pct}%`; });
