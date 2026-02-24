/* main.js — shared interactive behaviour */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Mobile hamburger --- */
  const ham = document.querySelector('.nav-hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (ham && navLinks) {
    ham.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  /* --- Highlight active nav link --- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    if (href === currentPage) a.classList.add('active');
  });

  /* --- Glossary toggles --- */
  document.querySelectorAll('.glossary-term').forEach(term => {
    term.addEventListener('click', () => {
      const def = term.nextElementSibling;
      const isOpen = term.classList.contains('open');
      // close all in same grid
      term.closest('.glossary-grid')?.querySelectorAll('.glossary-term').forEach(t => {
        t.classList.remove('open');
        t.nextElementSibling?.classList.remove('visible');
      });
      if (!isOpen) {
        term.classList.add('open');
        def?.classList.add('visible');
      }
    });
  });

  /* --- Tab switcher --- */
  document.querySelectorAll('.tab-bar').forEach(bar => {
    bar.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const group = btn.dataset.group;
        const panelId = btn.dataset.panel;
        // deactivate all buttons in group
        document.querySelectorAll(`[data-group="${group}"]`).forEach(el => el.classList.remove('active'));
        // deactivate all panels associated with this tab bar
        bar.querySelectorAll('.tab-btn').forEach(b => {
          const p = document.getElementById(b.dataset.panel);
          if (p) p.classList.remove('active');
        });
        // activate clicked button + its panel
        btn.classList.add('active');
        document.getElementById(panelId)?.classList.add('active');
      });
    });
  });

  /* --- Accordion --- */
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const body = header.nextElementSibling;
      const isOpen = header.classList.contains('open');
      header.classList.toggle('open', !isOpen);
      body?.classList.toggle('open', !isOpen);
    });
  });

  /* --- Smooth reveal on scroll --- */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.05 });

  document.querySelectorAll('.reveal').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

});
