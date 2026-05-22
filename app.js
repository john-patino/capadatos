/* app.js — SistemaProductos Guide */
(function () {
  'use strict';

  const navbar   = document.getElementById('navbar');
  const navToggle= document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const backTop  = document.getElementById('backTop');
  const sections = document.querySelectorAll('section[id]');
  const navAs    = document.querySelectorAll('.nav-links a:not(.nav-repo-btn)');

  /* ── scroll ───────────────────────────────────────────────── */
  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 20);
    backTop.classList.toggle('visible', y > 350);
    // active nav
    let cur = '';
    sections.forEach(s => { if (y >= s.offsetTop - 90) cur = s.id; });
    navAs.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ── mobile menu ──────────────────────────────────────────── */
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  document.addEventListener('click', e => {
    if (!navbar.contains(e.target)) navLinks.classList.remove('open');
  });
  navAs.forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

  /* ── smooth anchor (offset for fixed nav) ─────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight - 12;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ── diagram tabs ─────────────────────────────────────────── */
  document.querySelectorAll('.dtab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.dtab').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.diagram-pane').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const pane = document.getElementById('d-' + btn.dataset.d);
      if (pane) pane.classList.add('active');
    });
  });

  /* ── WPF code tabs ────────────────────────────────────────── */
  document.querySelectorAll('.ctab').forEach(btn => {
    btn.addEventListener('click', () => {
      const wrap = btn.closest('.code-tabs');
      wrap.querySelectorAll('.ctab').forEach(b => b.classList.remove('active'));
      wrap.querySelectorAll('.ctab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const pane = document.getElementById(btn.dataset.t);
      if (pane) pane.classList.add('active');
    });
  });

  /* ── copy button on every code block ─────────────────────── */
  document.querySelectorAll('.code-block pre, .cw pre, .ce-code').forEach(pre => {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:relative';
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);

    const btn = document.createElement('button');
    btn.textContent = 'Copiar';
    Object.assign(btn.style, {
      position:'absolute', top:'.5rem', right:'.5rem',
      background:'rgba(34,46,74,.9)', border:'1px solid #2a3350',
      color:'#8a97b8', fontFamily:'JetBrains Mono,monospace',
      fontSize:'.63rem', padding:'.22rem .5rem', borderRadius:'4px',
      cursor:'pointer', transition:'color .15s,border-color .15s', zIndex:'2'
    });
    btn.addEventListener('mouseenter', () => { btn.style.color='#e2e8f4'; btn.style.borderColor='#5b8dee'; });
    btn.addEventListener('mouseleave', () => { if(btn.textContent!=='¡Copiado!'){btn.style.color='#8a97b8';btn.style.borderColor='#2a3350';} });
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(pre.innerText).then(() => {
        btn.textContent='¡Copiado!'; btn.style.color='#3dd68c'; btn.style.borderColor='#3dd68c';
        setTimeout(() => { btn.textContent='Copiar'; btn.style.color='#8a97b8'; btn.style.borderColor='#2a3350'; }, 1800);
      }).catch(() => { btn.textContent='Error'; setTimeout(()=>btn.textContent='Copiar',1800); });
    });
    wrap.appendChild(btn);
  });

  /* ── scroll reveal ────────────────────────────────────────── */
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold:.08, rootMargin:'0px 0px -30px 0px' });

  document.querySelectorAll('.reveal, .theory-card, .arch-layer, .err, .ctrl, .config-item').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (Math.min(i % 5, 4) * 0.07) + 's';
    obs.observe(el);
  });

  onScroll();
})();
