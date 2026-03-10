document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("primary-menu");
  const navAnchors = document.querySelectorAll('a[href^="#"]');
  const revealItems = document.querySelectorAll(".reveal");
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  function toggleMenu(forceState) {
    const shouldOpen = typeof forceState === "boolean" ? forceState : !navLinks.classList.contains("is-open");

    navLinks.classList.toggle("is-open", shouldOpen);
    menuToggle.classList.toggle("is-open", shouldOpen);
    menuToggle.setAttribute("aria-expanded", String(shouldOpen));
    menuToggle.setAttribute("aria-label", shouldOpen ? "Close menu" : "Open menu");
  }

  menuToggle.addEventListener("click", () => {
    toggleMenu();
  });

  // Add a subtle shadow once the page starts scrolling.
  const updateHeaderState = () => {
    header.classList.toggle("scrolled", window.scrollY > 10);
  };

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  // Smooth scrolling keeps navigation polished and closes the mobile menu after a selection.
  navAnchors.forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");

      if (!targetId || targetId.length <= 1) {
        return;
      }

      const target = document.querySelector(targetId);

      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      toggleMenu(false);
    });
  });

  document.addEventListener("click", (event) => {
    if (window.innerWidth > 780 || !navLinks.classList.contains("is-open")) {
      return;
    }

    const clickedInsideMenu = navLinks.contains(event.target) || menuToggle.contains(event.target);
    if (!clickedInsideMenu) {
      toggleMenu(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 780) {
      toggleMenu(false);
    }
  });

  // Reveal sections as they enter the viewport.
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
  );

  revealItems.forEach((item) => {
    if (!item.classList.contains("visible")) {
      revealObserver.observe(item);
    }
  });

  function setFieldError(fieldName, message) {
    const field = document.getElementById(fieldName);
    const error = document.getElementById(`${fieldName}-error`);

    field.classList.toggle("input-error", Boolean(message));
    error.textContent = message;
  }

  function validateForm() {
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let isValid = true;

    if (name.length < 2) {
      setFieldError("name", "Please enter at least 2 characters.");
      isValid = false;
    } else {
      setFieldError("name", "");
    }

    if (!emailPattern.test(email)) {
      setFieldError("email", "Please enter a valid email address.");
      isValid = false;
    } else {
      setFieldError("email", "");
    }

    if (message.length < 12) {
      setFieldError("message", "Please add a short message with at least 12 characters.");
      isValid = false;
    } else {
      setFieldError("message", "");
    }

    return isValid;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.classList.remove("success");
    formStatus.textContent = "";

    if (!validateForm()) {
      formStatus.textContent = "Please review the highlighted fields and try again.";
      return;
    }

    form.reset();
    formStatus.classList.add("success");
    formStatus.textContent = "Thanks! Your message has been validated and is ready to send.";
  });
});