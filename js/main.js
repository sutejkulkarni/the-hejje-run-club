/**
 * The HEJJE Run Club — Interactive UI Controller
 * Zero external runtime dependencies; accessible keyboard & pointer support.
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky header scroll state
  const header = document.querySelector('.site-header');
  if (header) {
    const syncHeaderState = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    syncHeaderState();
    window.addEventListener('scroll', syncHeaderState, { passive: true });
  }

  // 2. Accessible Mobile Navigation Drawer
  const navToggle = document.querySelector('.nav-toggle');
  const navDrawer = document.querySelector('.nav-drawer');
  if (navToggle && navDrawer) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navDrawer.classList.toggle('is-open', !expanded);
    });

    navDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navDrawer.classList.remove('is-open');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navDrawer.classList.contains('is-open')) {
        navToggle.setAttribute('aria-expanded', 'false');
        navDrawer.classList.remove('is-open');
        navToggle.focus();
      }
    });
  }

  // 3. Accessible Training Structure Tabs
  const tabTriggers = document.querySelectorAll('.tab-trigger');
  const tabPanels = document.querySelectorAll('.tab-panel');
  if (tabTriggers.length && tabPanels.length) {
    tabTriggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const targetId = trigger.getAttribute('aria-controls');

        tabTriggers.forEach((btn) => {
          btn.setAttribute('aria-selected', 'false');
        });
        trigger.setAttribute('aria-selected', 'true');

        tabPanels.forEach((panel) => {
          panel.classList.toggle('is-active', panel.id === targetId);
        });
      });
    });
  }

  // 4. Accessible FAQ Accordion
  const faqButtons = document.querySelectorAll('.faq-btn');
  faqButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const panelId = btn.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);

      // Collapse other items for clean reading
      faqButtons.forEach((otherBtn) => {
        if (otherBtn !== btn) {
          otherBtn.setAttribute('aria-expanded', 'false');
          const otherPanel = document.getElementById(otherBtn.getAttribute('aria-controls'));
          if (otherPanel) otherPanel.hidden = true;
        }
      });

      btn.setAttribute('aria-expanded', String(!isExpanded));
      if (panel) {
        panel.hidden = isExpanded;
      }
    });
  });

  // 5. Expandable Wall Gallery & Lightbox
  const toggleGalleryBtn = document.getElementById('toggle-gallery-btn');
  const extraGalleryItems = document.querySelectorAll('.wall-tile.is-extra');
  if (toggleGalleryBtn && extraGalleryItems.length) {
    toggleGalleryBtn.addEventListener('click', () => {
      const isExpanded = toggleGalleryBtn.getAttribute('aria-expanded') === 'true';
      const nextState = !isExpanded;
      toggleGalleryBtn.setAttribute('aria-expanded', String(nextState));

      extraGalleryItems.forEach((item) => {
        item.hidden = !nextState;
      });

      const labelSpan = toggleGalleryBtn.querySelector('span');
      const icon = toggleGalleryBtn.querySelector('i');
      if (labelSpan) {
        labelSpan.textContent = nextState ? 'Show Less' : 'Show More';
      }
      if (icon) {
        icon.style.transform = nextState ? 'rotate(180deg)' : 'rotate(0deg)';
      }
    });
  }

  const lightbox = document.getElementById('hejje-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  let lastFocusedThumb = null;

  if (lightbox && lightboxImg && lightboxCaption) {
    document.querySelectorAll('.wall-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        const img = btn.querySelector('img');

        if (img) {
          lastFocusedThumb = btn;
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt || 'HEJJE Run Club photo';
          lightboxCaption.textContent = '';
          lightbox.hidden = false;
          document.body.style.overflow = 'hidden';
          if (lightboxClose) lightboxClose.focus();
        }
      });
    });

    const closeLightbox = () => {
      lightbox.hidden = true;
      document.body.style.overflow = '';
      if (lastFocusedThumb) lastFocusedThumb.focus();
    };

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.querySelectorAll('[data-close-lightbox]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }
});
