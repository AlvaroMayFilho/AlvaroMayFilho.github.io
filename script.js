// Ano do rodapé
document.getElementById('ano').textContent = new Date().getFullYear();

// Menu no celular
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const aberto = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', aberto);
});
document.querySelectorAll('.nav-links a').forEach(a =>
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Borda na navegação ao rolar
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Animação de entrada
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Copiar e-mail
document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      const original = btn.textContent;
      btn.textContent = 'Copiado ✓';
      btn.classList.add('ok');
      setTimeout(() => { btn.textContent = original; btn.classList.remove('ok'); }, 1800);
    } catch (_) {
      window.location.href = 'mailto:' + btn.dataset.copy;
    }
  });
});
