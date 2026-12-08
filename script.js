(() => {
  'use strict';

  // عدّل بيانات التواصل الرسمية هنا؛ ستتحدّث روابط الموقع تلقائيًا.
  const CONTACT = {
    phone: '+966501988010',
    whatsappNumber: '966501988010',
    instagramUrl: 'https://www.instagram.com/a7la_lgemat/',
    instagramHandle: '@a7la_lgemat'
  };

  const ORDER_MESSAGE = 'السلام عليكم، أرغب بالطلب من أحلى اللقيمات';

  function digitsOnly(value) {
    return String(value || '').replace(/[^0-9]/g, '');
  }

  function makeWhatsAppUrl(number, message = ORDER_MESSAGE) {
    const numberDigits = digitsOnly(number);
    return `https://wa.me/${numberDigits}?text=${encodeURIComponent(message)}`;
  }

  function updateContactLinks() {
    const whatsappUrl = makeWhatsAppUrl(CONTACT.whatsappNumber);
    document.querySelectorAll('[data-wa-link]').forEach((link) => {
      link.href = whatsappUrl;
    });

    document.querySelectorAll('[data-wa-product]').forEach((link) => {
      const productName = link.getAttribute('data-wa-product') || '';
      link.href = makeWhatsAppUrl(CONTACT.whatsappNumber, `${ORDER_MESSAGE}: ${productName}`);
    });

    const phoneHref = CONTACT.phone.replace(/[^0-9+]/g, '');
    document.querySelectorAll('[data-phone-link]').forEach((link) => {
      link.href = `tel:${phoneHref}`;
    });
    document.querySelectorAll('[data-phone-text]').forEach((node) => {
      node.textContent = CONTACT.phone;
    });

    document.querySelectorAll('[data-instagram-link]').forEach((link) => {
      link.href = CONTACT.instagramUrl;
    });
    document.querySelectorAll('[data-instagram-handle]').forEach((node) => {
      node.textContent = CONTACT.instagramHandle;
    });
  }

  function setupMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;

    const closeMenu = () => {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'فتح القائمة');
      nav.classList.remove('is-open');
    };

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'فتح القائمة' : 'إغلاق القائمة');
      nav.classList.toggle('is-open', !isOpen);
    });

    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });
  }

  function setupReveal() {
    const items = Array.from(document.querySelectorAll('.reveal'));
    if (!items.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    document.body.classList.add('js-ready');
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    items.forEach((item) => observer.observe(item));
  }

  updateContactLinks();
  setupMobileMenu();
  setupReveal();

  const year = document.getElementById('current-year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
