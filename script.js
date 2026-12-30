(() => {
  'use strict';

  const WHATSAPP_NUMBER = '919990120677';
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const bookingForm = document.getElementById('bookingForm');
  const serviceSelect = document.getElementById('serviceSelect');
  const bookingDate = document.getElementById('bookingDate');
  const formFeedback = document.getElementById('formFeedback');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const currentYear = document.getElementById('currentYear');

  // Set current year in footer
  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }

  // Prevent selecting past dates
  if (bookingDate) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    bookingDate.min = `${yyyy}-${mm}-${dd}`;
  }

  // Header scroll styling & active nav link highlight
  const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const handleScroll = () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 40);
    }

    const scrollPos = window.scrollY + 140;
    let activeId = 'home';

    for (const sec of observedSections) {
      if (sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    }

    for (const link of navLinks) {
      const target = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', target === activeId);
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile menu toggle
  const setMenuOpen = (isOpen) => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    mobileNav.hidden = !isOpen;
  };

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
  }

  // Pre-select service when clicking "Book ->" on service/academy cards
  document.querySelectorAll('.select-service-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.getAttribute('data-service');
      if (serviceSelect && chosen) {
        serviceSelect.value = chosen;
      }
      const bookSection = document.getElementById('book');
      if (bookSection) {
        bookSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setTimeout(() => {
        const nameField = document.getElementById('clientName');
        if (nameField) nameField.focus({ preventScroll: true });
      }, 450);
    });
  });

  // Format date & time neatly for WhatsApp message
  const formatDate = (isoDate) => {
    if (!isoDate) return '';
    const [y, m, d] = isoDate.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatTime = (time24) => {
    if (!time24) return '';
    const [hoursStr, minutes] = time24.split(':');
    let hours = Number(hoursStr);
    const suffix = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${hours}:${minutes} ${suffix}`;
  };

  // Booking form -> opens WhatsApp with filled message
  if (bookingForm && formFeedback) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.getElementById('clientName').value.trim();
      const phone = document.getElementById('clientPhone').value.trim();
      const service = serviceSelect.value;
      const dateVal = bookingDate.value;
      const timeVal = document.getElementById('bookingTime').value;
      const notes = document.getElementById('bookingNotes').value.trim();

      const digitsOnly = phone.replace(/\D/g, '');

      if (!name || !digitsOnly || !service || !dateVal || !timeVal) {
        formFeedback.textContent = 'Please fill in your name, phone number, service, date, and time.';
        formFeedback.className = 'form-feedback error';
        return;
      }

      if (digitsOnly.length < 10) {
        formFeedback.textContent = 'Please enter a valid 10-digit phone number.';
        formFeedback.className = 'form-feedback error';
        return;
      }

      const lines = [
        'Hi Priyanka, I would like to request an appointment at Picasso - The Nail Salon & Academy.',
        '',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Service / Enquiry: ${service}`,
        `Preferred Date: ${formatDate(dateVal)}`,
        `Preferred Time: ${formatTime(timeVal)}`,
      ];

      if (notes) {
        lines.push(`Notes: ${notes}`);
      }

      const encodedMessage = encodeURIComponent(lines.join('\n'));
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

      formFeedback.textContent = 'Opening WhatsApp with your booking details...';
      formFeedback.className = 'form-feedback success';

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // Gallery Lightbox
  const closeLightbox = () => {
    if (!lightbox || !lightboxImg) return;
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = item.getAttribute('data-src') || '';
      lightboxImg.alt = item.querySelector('img')?.alt || 'Gallery preview';
      lightboxCaption.textContent = item.getAttribute('data-caption') || '';
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      lightboxClose?.focus();
    });
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }
})();
