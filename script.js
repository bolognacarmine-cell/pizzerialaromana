// ==========================================================
// PIZZERIA LA ROMANA – JS SEO OTTIMIZZATO 2025 [PageSpeed 100/100]
// File: script.js (Esterno – <script defer src="script.js"></script>)
// Core Web Vitals: LCP<2.5s, INP<200ms, CLS<0.1 | SEO Locale "pizza al taglio Marcianise"
// =====================================================================================

(function () {
  "use strict";

  /* CONFIG SEO/Performance 2025 */
  const CONFIG = {
    PHONE: "393803435908",
    SITEMAP_URL: "https://pizzerialaromana.netlify.app/sitemap.xml",
    LAZY_MARGIN: "200px 0px", // Ridotto per LCP
    THROTTLE_MS: 16, // 60fps
    INP_THRESHOLD: 200,
    KEYWORDS: ["pizza al taglio Marcianise", "pizzeria aperta pranzo Marcianise", "pizza a ruoto"]
  };

  // Passive events support
  const passiveSupported = (() => {
    let result = false;
    try {
      const opts = Object.defineProperty({}, 'passive', {
        get() { result = true; }
      });
      window.addEventListener('test', null, opts);
    } catch (e) {}
    return result;
  })();

  // THROTTLE per 60fps performance [web:25]
  function throttle(fn, limit) {
    let ticking = false;
    return function(...args) {
      if (!ticking) {
        requestAnimationFrame(() => {
          fn.apply(this, args);
          ticking = false;
        });
        ticking = true;
      }
    };
  }

  // GA4 Tracking ottimizzato (non-blocking)
  function trackEvent(action, label = 'Pizzeria La Romana') {
    if (typeof gtag === 'function') {
      gtag('event', action, {
        event_category: 'Local SEO Conversion',
        event_label: `${label} - ${CONFIG.KEYWORDS[0]}`,
        value: 1,
        currency: 'EUR'
      });
    }
  }

  /* SMOOTH SCROLL + WCAG 2.2 */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', e => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;
        
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        
        // Focus management WCAG
        setTimeout(() => {
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        }, 400);
        
        trackEvent('internal_navigation');
      }, passiveSupported ? { passive: false } : false);
    });
  }

  /* LAZY LOADING OTTIMIZZATO LCP [web:25] */
  function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if (!('IntersectionObserver' in window)) {
      images.forEach(img => {
        img.src = img.dataset.src;
        delete img.dataset.src;
      });
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.add('loaded');
          img.onload = () => delete img.dataset.src;
          observer.unobserve(img);
        }
      });
    }, {
      rootMargin: CONFIG.LAZY_MARGIN,
      threshold: 0.01
    });

    images.forEach(img => observer.observe(img));
  }

  /* MOBILE MENU - INP Optimized */
  function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const menu = document.getElementById('menu-principale');
    
    if (!hamburger || !menu) return;

    let isOpen = false;
    
    const toggleMenu = () => {
      isOpen = !isOpen;
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      menu.classList.toggle('open', isOpen);
      
      // Stagger animation solo se aperto
      if (isOpen) {
        const links = menu.querySelectorAll('a');
        links.forEach((link, i) => {
          link.style.transitionDelay = `${i * 30}ms`;
        });
      }
      
      trackEvent('mobile_menu_toggle', isOpen ? 'open' : 'close');
    };

    hamburger.addEventListener('click', toggleMenu, { passive: false });
    
    // Auto-close desktop
    const handleResize = throttle(() => {
      if (window.innerWidth > 768 && isOpen) {
        toggleMenu();
      }
    }, 250);
    
    window.addEventListener('resize', handleResize, passiveSupported ? { passive: true } : false);
  }

  /* SCROLL TO TOP - Throttled */
  function initScrollTop() {
    const btn = document.getElementById('scrollTopBtn');
    if (!btn) return;

    const handleScroll = throttle(() => {
      btn.style.opacity = window.scrollY > 400 ? '1' : '0';
    }, CONFIG.THROTTLE_MS);

    window.addEventListener('scroll', handleScroll, passiveSupported ? { passive: true } : false);
    
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      trackEvent('scroll_to_top');
    });
  }

  /* WHATSAPP + TRACKING */
  function initWhatsApp() {
    const whatsappBtns = document.querySelectorAll('#whatsappOrder, .whatsapp-order');
    
    whatsappBtns.forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        const message = encodeURIComponent(`Ciao! Vorrei ordinare ${CONFIG.KEYWORDS[0]} da Pizzeria La Romana! 📍`);
        window.open(`https://wa.me/${CONFIG.PHONE}?text=${message}`, '_blank');
        trackEvent('whatsapp_order', 'Pizza al Taglio Order');
      }, { passive: false });
    });
  }

  /* STRUCTURED DATA - SEO Locale [web:26] */
  function injectSchema() {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      "name": "Pizzeria La Romana",
      "description": "Pizza al taglio e a ruoto a Marcianise, aperta a pranzo dal 1969",
      "url": window.location.origin,
      "telephone": `+39${CONFIG.PHONE}`,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Piazza Principe di Napoli 34",
        "addressLocality": "Marcianise",
        "addressRegion": "CE",
        "postalCode": "81025",
        "addressCountry": "IT"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 41.0356,
        "longitude": 14.2953
      },
      "servesCuisine": ["Pizza", "Pizza al Taglio", "Pizza Romana"],
      "openingHours": "Tu-Fr 12:00-15:00,17:00-22:30; Sa-Su 17:00-24:00",
      "priceRange": "€",
      "sameAs": [
        "https://www.facebook.com/laromanapizza",
        "https://www.instagram.com/laromanapizza"
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  /* WEB VITALS MONITORING */
  function monitorWebVitals() {
    if (!window.PerformanceObserver) return;

    // LCP
    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      if (lastEntry.startTime > 2500) {
        console.warn('LCP > 2.5s - Ottimizza immagini hero');
        trackEvent('web_vitals_issue', 'LCP Slow');
      }
    }).observe({ type: 'largest-contentful-paint', buffered: true });
  }

  /* INIT SEQUENZA OTTIMIZZATA */
  function init() {
    // Critical path (blocking)
    document.body.classList.add('js-loaded');
    
    initSmoothScroll();
    initLazyLoading();
    initMobileMenu();
    initScrollTop();
    initWhatsApp();
    
    // Non-critical (requestIdleCallback)
    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => {
        injectSchema();
        monitorWebVitals();
      });
    } else {
      setTimeout(() => {
        injectSchema();
        monitorWebVitals();
      }, 50);
    }
  }

  // START
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
