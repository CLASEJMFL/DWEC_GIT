document.querySelector('#formLogin').addEventListener('submit', async e => {
  e.preventDefault();
  const fd = new FormData(e.target);
  try {
    await login(fd.get('email'), fd.get('password'));
    document.querySelector('#dlgLogin').close();
  } catch (err) {
    document.querySelector('#errorLogin').textContent = err.message;
  }
});
