const buttons = document.querySelectorAll('.btn');
const status = document.querySelector('.status');

buttons.forEach(button => {
  const layer = document.createElement('span');
  layer.className = 'ripples';
  button.append(layer);

  button.addEventListener('click', event => {
    // Active state: one button at a time; click again to switch it off
    const on = button.getAttribute('aria-pressed') !== 'true';
    buttons.forEach(b => b.setAttribute('aria-pressed', 'false'));
    button.setAttribute('aria-pressed', String(on));
    const name = button.querySelector('.label').textContent;
    status.textContent = `${name} ${on ? 'is active' : 'is off'}`;

    // Ripple from the click point (centre for keyboard clicks)
    const box = button.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = (event.detail ? event.clientX - box.left : box.width / 2) + 'px';
    ripple.style.top = (event.detail ? event.clientY - box.top : box.height / 2) + 'px';
    layer.append(ripple);
    setTimeout(() => ripple.remove(), 700);

    // Restart the icon animation
    button.classList.remove('go');
    void button.offsetWidth;
    button.classList.add('go');
  });
});
