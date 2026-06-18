/* =============================================
   WEB LAB BLOG — script.js
   Funcionalidades:
   1. Modo Noturno (Dark Mode)
   2. Acessibilidade: Tamanho de Fonte
   3. Validação de Formulário
============================================= */

// ──────────────────────────────────────────
// 1. MODO NOTURNO
// ──────────────────────────────────────────
(function initDarkMode() {
  const btn = document.getElementById('btn-dark-mode');
  if (!btn) return;

  const saved = localStorage.getItem('darkMode');
  if (saved === 'true') {
    document.body.classList.add('dark-mode');
    btn.textContent = '☀️ Claro';
  }

  btn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    btn.textContent = isDark ? '☀️ Claro' : '🌙 Escuro';
    localStorage.setItem('darkMode', isDark);
  });
})();

// ──────────────────────────────────────────
// 2. TAMANHO DE FONTE (Acessibilidade)
// ──────────────────────────────────────────
(function initFontSize() {
  const btnUp   = document.getElementById('btn-font-up');
  const btnDown = document.getElementById('btn-font-down');
  if (!btnUp || !btnDown) return;

  const MIN = 14;
  const MAX = 22;
  const STEP = 2;

  let current = parseInt(localStorage.getItem('fontSize')) || 16;
  applySize(current);

  btnUp.addEventListener('click', () => {
    if (current < MAX) { current += STEP; applySize(current); }
  });

  btnDown.addEventListener('click', () => {
    if (current > MIN) { current -= STEP; applySize(current); }
  });

  function applySize(size) {
    document.documentElement.style.fontSize = size + 'px';
    localStorage.setItem('fontSize', size);
  }
})();

// ──────────────────────────────────────────
// 3. VALIDAÇÃO DE FORMULÁRIO
// ──────────────────────────────────────────
(function initFormValidation() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const rules = {
    'name':    { required: true, minLength: 3, label: 'Nome' },
    'email':   { required: true, email: true,   label: 'E-mail' },
    'subject': { required: true, minLength: 4,  label: 'Assunto' },
    'message': { required: true, minLength: 20, label: 'Mensagem' },
  };

  // Validate on blur for UX
  Object.keys(rules).forEach(fieldName => {
    const el = form.querySelector(`[name="${fieldName}"]`);
    if (el) el.addEventListener('blur', () => validateField(el, rules[fieldName]));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    Object.keys(rules).forEach(fieldName => {
      const el = form.querySelector(`[name="${fieldName}"]`);
      if (el && !validateField(el, rules[fieldName])) valid = false;
    });

    if (valid) {
      const successMsg = document.getElementById('form-success');
      if (successMsg) {
        form.style.display = 'none';
        successMsg.style.display = 'block';
      }
    }
  });

  function validateField(el, rule) {
    const value = el.value.trim();
    const group = el.closest('.form-group');
    const errorEl = group ? group.querySelector('.field-error') : null;
    let error = '';

    if (rule.required && !value) {
      error = `${rule.label} é obrigatório.`;
    } else if (rule.email && value && !isValidEmail(value)) {
      error = 'Informe um e-mail válido.';
    } else if (rule.minLength && value.length < rule.minLength) {
      error = `${rule.label} deve ter pelo menos ${rule.minLength} caracteres.`;
    }

    if (error) {
      group && group.classList.add('has-error');
      if (errorEl) errorEl.textContent = error;
      return false;
    } else {
      group && group.classList.remove('has-error');
      if (errorEl) errorEl.textContent = '';
      return true;
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
})();

// ──────────────────────────────────────────
// 4. MARCA LINK ATIVO NA NAVBAR
// ──────────────────────────────────────────
(function markActiveNav() {
  const links = document.querySelectorAll('.nav-links a');
  const current = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();
