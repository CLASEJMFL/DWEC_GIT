form.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');

  btn.disabled = true;
  btn.textContent = 'Registrando...';
  try {
    await crear(/* datos del formulario */);
    form.reset();
    cargar();
  } catch (err) {
    alert(err.message);
  } finally {                                            // se ejecuta SIEMPRE
    btn.disabled = false;
    btn.textContent = 'Registrar';
  }
});
