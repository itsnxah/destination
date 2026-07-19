/* =====================================================================
   DESTINATION — script.js
   Läuft auf allen Seiten. Jeder Block prüft, ob seine Elemente existieren,
   damit dieselbe Datei überall eingebunden werden kann.
   ===================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer-Jahr ---------- */
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Navbar: Scroll-Zustand ---------- */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Aktiven Nav-Link markieren ---------- */
  const currentFile = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav-links a, .nav-mobile-panel a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentFile || (currentFile === '' && href === 'index.html')) {
      a.classList.add('is-active');
    }
  });

  /* ---------- Mobiles Menü ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const mobilePanel = document.querySelector('.nav-mobile-panel');
  if (navToggle && mobilePanel) {
    const closeMenu = () => {
      navToggle.classList.remove('is-open');
      mobilePanel.classList.remove('is-open');
      document.body.style.overflow = '';
    };
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.classList.toggle('is-open');
      mobilePanel.classList.toggle('is-open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    mobilePanel.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  }

  /* ---------- Scroll-Reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Animierte Statistik-Zahlen ---------- */
  const statEls = document.querySelectorAll('[data-count]');
  if (statEls.length) {
    const animateCount = (el) => {
      const target = parseFloat(el.dataset.count);
      const suffixEl = el.querySelector('.suffix');
      const numberSpan = document.createElement('span');
      numberSpan.className = 'number';
      el.prepend(numberSpan);
      if (reduceMotion) { numberSpan.textContent = target; return; }
      const duration = 1600;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        numberSpan.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window) {
      const statIo = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            statIo.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      statEls.forEach(el => statIo.observe(el));
    } else {
      statEls.forEach(animateCount);
    }
  }

  /* ---------- Hero-Parallax (nur Startseite) ---------- */
  const heroImg = document.querySelector('.hero-bg img');
  if (heroImg && !reduceMotion) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight) {
        heroImg.style.transform = `scale(1.08) translateY(${y * 0.18}px)`;
      }
    }, { passive: true });
  }

  /* ---------- Magnetischer Effekt auf primären Buttons ---------- */
  if (!reduceMotion && matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.btn-primary').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------- Floating Buttons: Buchen + Nach oben ---------- */
  const fabBook = document.querySelector('.fab-book');
  const fabTop = document.querySelector('.fab-top');
  if (fabBook || fabTop) {
    const toggleFabs = () => {
      const past = window.scrollY > window.innerHeight * 0.6;
      if (fabBook) fabBook.classList.toggle('is-visible', past);
      if (fabTop) fabTop.classList.toggle('is-visible', past);
    };
    toggleFabs();
    window.addEventListener('scroll', toggleFabs, { passive: true });
  }
  if (fabTop) {
    fabTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  }

  /* =====================================================================
     EVENTS-SEITE: Filter + Detailansicht
     ===================================================================== */
  const eventGrid = document.querySelector('.event-grid');
  if (eventGrid) {
    const filterBtns = document.querySelectorAll('.filter-bar .filter-btn');
    const cards = document.querySelectorAll('.event-card');
    const emptyState = document.querySelector('.empty-state');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const filter = btn.dataset.filter;
        let visibleCount = 0;
        cards.forEach(card => {
          const match = filter === 'alle' || card.dataset.category === filter;
          card.hidden = !match;
          if (match) visibleCount++;
        });
        if (emptyState) emptyState.hidden = visibleCount !== 0;
      });
    });

    const modal = document.querySelector('.event-modal');
    if (modal) {
      const modalImg = modal.querySelector('.modal-image img');
      const modalTag = modal.querySelector('.event-tag');
      const modalDate = modal.querySelector('.event-date');
      const modalName = modal.querySelector('h3');
      const modalLoc = modal.querySelector('.event-loc');
      const modalDesc = modal.querySelector('.modal-desc');
      let lastFocused = null;

      const openModal = (card) => {
        lastFocused = document.activeElement;
        modalImg.src = card.querySelector('img').src;
        modalImg.alt = card.querySelector('img').alt;
        modalTag.textContent = card.querySelector('.event-tag').textContent;
        modalDate.textContent = card.querySelector('.event-date').textContent;
        modalName.textContent = card.querySelector('.event-name').textContent;
        modalLoc.textContent = card.querySelector('.event-loc').textContent;
        modalDesc.textContent = card.dataset.desc || '';
        modal.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        modal.querySelector('.modal-close').focus();
      };
      const closeModal = () => {
        modal.classList.remove('is-open');
        document.body.style.overflow = '';
        if (lastFocused) lastFocused.focus();
      };
      cards.forEach(card => card.addEventListener('click', () => openModal(card)));
      modal.querySelector('.modal-close').addEventListener('click', closeModal);
      modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal(); });
    }
  }

  /* =====================================================================
     GALERIE-SEITE: Filter + Lightbox
     ===================================================================== */
  const masonry = document.querySelector('.masonry');
  if (masonry) {
    const filterBtns = document.querySelectorAll('.gallery-filter-bar .filter-btn');
    const items = document.querySelectorAll('.gallery-item');
    const galleryEmptyState = masonry.parentElement.querySelector('.empty-state');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const filter = btn.dataset.filter;
        let visibleCount = 0;
        items.forEach(item => {
          const match = filter === 'alle' || item.dataset.category === filter;
          item.hidden = !match;
          if (match) visibleCount++;
        });
        if (galleryEmptyState) galleryEmptyState.hidden = visibleCount !== 0;
      });
    });

    const lightbox = document.querySelector('.lightbox');
    if (lightbox) {
      const lbImg = lightbox.querySelector('.modal-image img');
      const lbVideo = lightbox.querySelector('.modal-image video');
      let visibleItems = [];
      let currentIndex = 0;
      let lastFocused = null;

      const getVisible = () => Array.from(items).filter(i => !i.hidden);

      const show = (index) => {
        visibleItems = getVisible();
        currentIndex = (index + visibleItems.length) % visibleItems.length;
        const el = visibleItems[currentIndex];
        const type = el.dataset.type || 'image';
        const src = el.dataset.src || el.querySelector('img')?.src || '';
        const alt = el.dataset.alt || el.querySelector('img')?.alt || '';
        lbVideo.pause();
        if (type === 'video') {
          lbImg.hidden = true;
          lbImg.removeAttribute('src');
          lbVideo.hidden = false;
          lbVideo.src = src;
        } else {
          lbVideo.hidden = true;
          lbVideo.removeAttribute('src');
          lbImg.hidden = false;
          lbImg.src = src;
          lbImg.alt = alt;
        }
      };
      const open = (item) => {
        lastFocused = document.activeElement;
        visibleItems = getVisible();
        currentIndex = visibleItems.indexOf(item);
        show(currentIndex);
        lightbox.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      };
      const close = () => {
        lightbox.classList.remove('is-open');
        document.body.style.overflow = '';
        lbVideo.pause();
        if (lastFocused) lastFocused.focus();
      };
      items.forEach(item => item.addEventListener('click', () => open(item)));
      lightbox.querySelector('.modal-close').addEventListener('click', close);
      lightbox.querySelector('.lightbox-prev').addEventListener('click', () => show(currentIndex - 1));
      lightbox.querySelector('.lightbox-next').addEventListener('click', () => show(currentIndex + 1));
      lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
      document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('is-open')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowRight') show(currentIndex + 1);
        if (e.key === 'ArrowLeft') show(currentIndex - 1);
      });
    }
  }

  /* =====================================================================
     KONTAKT-SEITE: Formular-Validierung + mailto-Versand
     ===================================================================== */
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    const CONTACT_EMAIL = 'booking@destination-band.de'; // TODO: durch eure echte Adresse ersetzen

    const fields = {
      name: contactForm.querySelector('#cf-name'),
      email: contactForm.querySelector('#cf-email'),
      phone: contactForm.querySelector('#cf-phone'),
      type: contactForm.querySelector('#cf-type'),
      message: contactForm.querySelector('#cf-message'),
    };

    const setError = (field, show) => {
      const group = field.closest('.form-group');
      if (group) group.classList.toggle('has-error', show);
    };

    const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      if (!fields.name.value.trim()) { setError(fields.name, true); valid = false; } else setError(fields.name, false);
      if (!isValidEmail(fields.email.value.trim())) { setError(fields.email, true); valid = false; } else setError(fields.email, false);
      if (!fields.message.value.trim()) { setError(fields.message, true); valid = false; } else setError(fields.message, false);

      if (!valid) return;

      const subject = `Buchungsanfrage – ${fields.type.value || 'Veranstaltung'} von ${fields.name.value}`;
      const bodyLines = [
        `Name: ${fields.name.value}`,
        `E-Mail: ${fields.email.value}`,
        `Telefon: ${fields.phone.value || '–'}`,
        `Art der Veranstaltung: ${fields.type.value || '–'}`,
        '',
        fields.message.value,
      ];
      const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

      const successBox = contactForm.querySelector('.form-success');
      if (successBox) successBox.classList.add('is-visible');

      window.location.href = mailtoUrl;
      contactForm.reset();
    });
  }

  /* ---------- FAQ-Akkordeon ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      item.closest('.faq-list').querySelectorAll('.faq-item').forEach(i => i.classList.remove('is-open'));
      if (!isOpen) item.classList.add('is-open');
    });
  });
});
