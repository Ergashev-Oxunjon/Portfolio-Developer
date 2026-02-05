(() => {
  "use strict";


  const $ = (sel, parent = document) => parent.querySelector(sel);
  const $$ = (sel, parent = document) => [...parent.querySelectorAll(sel)];


  const navLinks = $$("[data-nav]");
  const sections = navLinks
    .map(link => document.getElementById(link.dataset.nav))
    .filter(Boolean);

  const setActiveLink = () => {
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const id = section.id;
      const link = $(`[data-nav="${id}"]`);
      if (!link) return;

      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;

      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();


  const revealItems = $$(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealItems.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback: show all
    revealItems.forEach(el => el.classList.add("is-visible"));
  }

  const canvas = $("#heroParticles");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let w, h, particles = [];
    const MAX_PARTICLES = 48;
    const FPS = 30;
    let lastTime = 0;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resize);
    resize();

    const createParticles = () => {
      particles = Array.from({ length: MAX_PARTICLES }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.4,
        speed: Math.random() * 0.25 + 0.05,
        drift: (Math.random() - 0.5) * 0.2,
        alpha: Math.random() * 0.5 + 0.25
      }));
    };

    createParticles();

    const draw = (time) => {
      if (time - lastTime < 1000 / FPS) {
        requestAnimationFrame(draw);
        return;
      }
      lastTime = time;

      ctx.clearRect(0, 0, w, h);

      particles.forEach(p => {
        ctx.beginPath();
        ctx.fillStyle = `rgba(229,231,235,${p.alpha})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        p.y += p.speed;
        p.x += p.drift;

        if (p.y > h) {
          p.y = -10;
          p.x = Math.random() * w;
        }
        if (p.x > w) p.x = 0;
        if (p.x < 0) p.x = w;
      });

      requestAnimationFrame(draw);
    };

    requestAnimationFrame(draw);
  }


  const form = $("#contactForm");
  const status = $("#formStatus");

  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }

      status.textContent = "Sending…";
      status.style.opacity = "0.8";

      setTimeout(() => {
        status.textContent = "Message sent (demo ✔)";
        status.style.opacity = "1";
        form.reset();
        form.classList.remove("was-validated");

        setTimeout(() => {
          status.textContent = "";
        }, 3000);
      }, 900);
    });
  }


  const yearEl = $("#year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

})();
