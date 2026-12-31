const demo = document.querySelector('form[data-demo]');
if (demo) {
  const message = demo.querySelector('output');
  demo.addEventListener('submit', function (event) {
    event.preventDefault();
    message.textContent = demo.dataset.demo === 'registration'
      ? 'Registration practice complete. No account was created.'
      : 'Login practice complete. No sign-in request was sent.';
  });
  function clearStatus() { message.textContent = ''; }
  demo.addEventListener('input', clearStatus);
  demo.addEventListener('reset', clearStatus);
  const next = demo.querySelector('[data-go]');
  if (next) next.addEventListener('click', () => location.assign(next.dataset.go));
}
const box = document.querySelector('details.map');
if (box) {
  box.addEventListener('toggle', () => {
    const frame = box.querySelector('iframe');
    if (box.open && !frame.hasAttribute('src')) frame.src = frame.dataset.map;
  });
}
