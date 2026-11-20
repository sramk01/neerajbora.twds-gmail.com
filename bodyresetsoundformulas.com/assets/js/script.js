document.addEventListener("DOMContentLoaded", function () {
  const revealElements = document.querySelectorAll(
    ".step2-content, .step2-visual, .protocol-feature-card, .why-card, .transition-card",
  );

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("step2-reveal-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    },
  );

  revealElements.forEach(function (element) {
    element.classList.add("step2-reveal");
    revealObserver.observe(element);
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const benefitElements = document.querySelectorAll(
    ".benefit-premium-card, .benefit-experience, .benefits-next-step",
  );

  const benefitObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("benefit-visible");
          benefitObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    },
  );

  benefitElements.forEach(function (element) {
    element.classList.add("benefit-hidden");
    benefitObserver.observe(element);
  });

  /* Stagger Benefit Cards */
  document
    .querySelectorAll(".benefit-premium-card")
    .forEach(function (card, index) {
      card.style.transitionDelay = index * 80 + "ms";
    });
});

document.addEventListener("DOMContentLoaded", function () {
  const protocolSteps = document.querySelectorAll(".protocol-step");
  const summary = document.querySelector(".process-summary");
  const nextSection = document.querySelector(".process-next-section");

  const processObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("process-step-visible");
          processObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    },
  );

  protocolSteps.forEach(function (step, index) {
    step.classList.add("process-step-hidden");

    step.style.transitionDelay = index * 120 + "ms";

    processObserver.observe(step);
  });

  if (summary) {
    summary.classList.add("process-step-hidden");
    processObserver.observe(summary);
  }

  if (nextSection) {
    nextSection.classList.add("process-step-hidden");
    processObserver.observe(nextSection);
  }

  /* Smooth Scroll */
  document
    .querySelectorAll(
      'a[href="#how-protocol-works"], a[href="#whats-included"]',
    )
    .forEach(function (link) {
      link.addEventListener("click", function (event) {
        const targetId = this.getAttribute("href");
        const target = document.querySelector(targetId);

        if (target) {
          event.preventDefault();

          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      });
    });
});

document.addEventListener("DOMContentLoaded", function () {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(function (item) {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", function () {
      const isActive = item.classList.contains("active");

      /* Close all FAQ items */
      faqItems.forEach(function (faq) {
        faq.classList.remove("active");

        const btn = faq.querySelector(".faq-question");

        if (btn) {
          btn.setAttribute("aria-expanded", "false");
        }
      });

      /* Open selected FAQ */
      if (!isActive) {
        item.classList.add("active");

        question.setAttribute("aria-expanded", "true");
      }
    });
  });
});

document.addEventListener("DOMContentLoaded", function () {
  /* Dynamic Copyright Year */
  const footerYear = document.getElementById("footerYear");

  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  /* Smooth Scroll */
  document
    .querySelectorAll(".frequency-footer a[href^='#']")
    .forEach(function (link) {
      link.addEventListener("click", function (event) {
        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") {
          return;
        }

        const target = document.querySelector(targetId);

        if (target) {
          event.preventDefault();

          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      });
    });

  /* Footer CTA Reveal */
  const footerElements = document.querySelectorAll(
    ".footer-cta-card, .footer-brand, .footer-column, .footer-disclaimer",
  );

  const footerObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("footer-element-visible");

          footerObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
    },
  );

  footerElements.forEach(function (element) {
    element.classList.add("footer-element-hidden");

    footerObserver.observe(element);
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  backToTop.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
});

const navbar = document.getElementById("mainNavbar");

window.addEventListener("scroll", function () {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

document.querySelectorAll(".navbar-nav .nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    const menu = document.getElementById("navbarMenu");
    const bsCollapse = bootstrap.Collapse.getInstance(menu);

    if (bsCollapse) {
      bsCollapse.hide();
    }
  });
});
