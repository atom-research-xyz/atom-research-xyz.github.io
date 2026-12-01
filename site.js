{
  // Where "Get in touch" buttons go. Change this one line when the inbox is ready.
  const CONTACT = 'https://github.com/atom-research-xyz';

  document.querySelectorAll('[data-contact]').forEach(a => { a.href = CONTACT; });

  const top = document.querySelector('.top');
  const btn = document.querySelector('.menu');
  if (top && btn) {
    btn.addEventListener('click', () => {
      const open = top.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Close' : 'Menu';
    });
  }

  const y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
}
