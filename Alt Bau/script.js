document.documentElement.classList.add("prevent-scroll-smooth");

window.addEventListener("load", () => {
  setTimeout(() => {
    document.documentElement.classList.remove("prevent-scroll-smooth");

    if (location.hash) {
      try {
        const target = document.querySelector(location.hash);
        if (target) {
          setTimeout(() => {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 60);
          return; 
        }
      } catch (err) {
        console.warn('Nevalidan location.hash ili element nije pronađen', err);
      }
    }

    window.scrollTo(0, 0);
  }, 60);
});

// ===============================
// FOOTER YEAR
// ===============================
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===============================
// SIMPLE CONTACT FORM HANDLER (FOR INDEX PAGE)
// ===============================
const simpleContactForm = document.getElementById('contactForm');
if (simpleContactForm) {
  simpleContactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert("Danke! Ihre Nachricht wurde erfolgreich gesendet.");
    simpleContactForm.reset();
  });
}


// ===============================
// SMOOTH SCROLL FOR SAME-PAGE LINKS
// ===============================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (href && href.length > 1) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===============================
//  (FAQ) 
// ===============================
function initAccordion() {
  document.querySelectorAll('.accordion-item').forEach(item => {
    const btn = item.querySelector('.accordion-title');
    const content = item.querySelector('.accordion-content');
    if (content) {
      content.style.maxHeight = content.classList.contains('open') ? content.scrollHeight + 'px' : '0';
      content.style.overflow = 'hidden';
      content.style.transition = 'max-height 300ms ease';
    }

    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        if (isOpen) {
          item.classList.remove('active');
          btn.setAttribute('aria-expanded', 'false');
          if (content) content.style.maxHeight = '0';
        } else {
          item.classList.add('active');
          btn.setAttribute('aria-expanded', 'true');
          if (content) content.style.maxHeight = content.scrollHeight + 'px';
        }
      });
    }
  });
}

// init accordion nakon DOM 
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAccordion);
} else {
  initAccordion();
}

// ===============================
// SCROLL REVEAL
// ===============================
const revealElements = document.querySelectorAll(".reveal");
const revealOnScroll = () => {
  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 120) {
      el.classList.add("visible");
    }
  });
};
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

function myFunction() {
  const menu = document.getElementById("mobileMenu");
  if (menu.classList.contains("open")) {
      menu.classList.remove("open");
  } else {
      menu.classList.add("open");
  }
}

// Fade-in sekcija nakon skrolovanja ispod hero-a
function fadeInBelowHero() {
    const hero = document.querySelector('.service-hero-final');
    const fadeSections = document.querySelectorAll('.fade-section');

    if (!hero) return;

    const heroBottom = hero.getBoundingClientRect().bottom;

    fadeSections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight - 60) {
            section.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', fadeInBelowHero);
window.addEventListener('load', fadeInBelowHero);

// ===============================
// CAROUSEL 
// ===============================
const track = document.querySelector(".carousel-track");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

if (track && prevBtn && nextBtn) {
  const slides = Array.from(track.children);
  let currentIndex = 0;

  function updateSlide() {
    const slideWidth = slides[0].offsetWidth;
    const gap = parseInt(getComputedStyle(track).gap) || 26;
    const offset = currentIndex * (slideWidth + gap);

    track.style.transform = `translateX(-${offset}px)`;
  }

  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex === 0) ? slides.length - 1 : currentIndex - 1;
    updateSlide();
  });

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex === slides.length - 1) ? 0 : currentIndex + 1;
    updateSlide();
  });

  window.addEventListener("resize", updateSlide);

  updateSlide();
}






// ===============================
// SHOW MORE / SHOW LESS – Services Text
// ===============================
function toggleText() {
    const intro = document.querySelector('.services-intro');
    const btn = document.querySelector('.read-more-btn');

    if (!intro || !btn) return;

    intro.classList.toggle('open');

    if (intro.classList.contains('open')) {
        intro.style.maxHeight = intro.scrollHeight + 'px';
        btn.textContent = "Weniger anzeigen";
    } else {
        intro.style.maxHeight = "180px"; 
        btn.textContent = "Mehr lesen"; 
    }
}


// ===============================
// MULTI-STEP CONTACT FORM
// ===============================
(function initMultiStepForm() {
  const form = document.getElementById('premiumForm');
  if (!form) return;

  const steps = form.querySelectorAll('.form-step');
  const nextBtns = form.querySelectorAll('.next-btn');
  const prevBtns = form.querySelectorAll('.prev-btn');
  const progressSteps = document.querySelectorAll('.contact-progress .step');
  const successModal = document.getElementById('successModal');

  let current = 0;

  function showStep(index) {
    steps.forEach((s, i) => s.classList.toggle('active', i === index));
    progressSteps.forEach((p, i) => p.classList.toggle('active', i <= index));
    current = index;
    form.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  nextBtns.forEach(btn => btn.addEventListener("click", () => {
    if (current < steps.length - 1) showStep(current + 1);
  }));

  prevBtns.forEach(btn => btn.addEventListener("click", () => {
    if (current > 0) showStep(current - 1);
  }));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (successModal) successModal.style.display = "flex";
    form.reset();
    showStep(0);
  });

  window.closeModal = function() {
    if (successModal) successModal.style.display = "none";
  };
})();

// ===============================
// PROJECTS POPUP / LIGHTBOX
// ===============================
(function initProjectPopup() {
  const cards = document.querySelectorAll(".project-card");
  const modal = document.getElementById("projectModal");
  const modalImg = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const closeBtn = document.getElementById("closeModal");

  if (!cards.length || !modal) return;

  cards.forEach(card => {
    card.addEventListener("click", () => {
      const img = card.dataset.image;
      const title = card.dataset.title;

      modalImg.src = img;
      modalTitle.textContent = title;
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  closeBtn.addEventListener("click", () => {
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "auto";
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "auto";
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "auto";
    }
  });
})();
