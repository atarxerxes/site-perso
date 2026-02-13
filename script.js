// ===== CONFIGURATION EMAILJS =====
// IMPORTANT: Remplacez ces valeurs par vos propres identifiants EmailJS
const EMAILJS_CONFIG = {
  publicKey: "DEGwXf8DIMEGtEqGu", // À remplacer
  serviceId: "service_af0y2fx", // À remplacer
  templateId: "template_xeffg1d", // À remplacer
};

// ===== MOBILE NAVIGATION =====
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

// Toggle mobile menu
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close mobile menu when clicking on a link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById("navbar");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  lastScroll = currentScroll;
});

// ===== SMOOTH SCROLL WITH OFFSET =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const offset = 80; // Height of navbar
      const targetPosition = target.offsetTop - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe elements for fade-in animation
const animateElements = document.querySelectorAll(
  ".timeline-item, .project-card, .skill-category, .stat-item, .education-item, .cert-item, .domain-item",
);

animateElements.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll("section[id]");

function highlightNavLink() {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute("id");
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach((link) => link.classList.remove("active"));
      if (navLink) {
        navLink.classList.add("active");
      }
    }
  });
}

window.addEventListener("scroll", highlightNavLink);

// ===== EMAILJS INITIALIZATION =====
(function () {
  // Initialize EmailJS with public key
  if (EMAILJS_CONFIG.publicKey !== "VOTRE_PUBLIC_KEY") {
    emailjs.init(EMAILJS_CONFIG.publicKey);
  }
})();

// ===== CONTACT FORM HANDLING =====
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // Check if EmailJS is configured
  if (EMAILJS_CONFIG.publicKey === "VOTRE_PUBLIC_KEY") {
    showFormStatus(
      "error",
      "Erreur : EmailJS n'est pas encore configuré. Veuillez consulter le fichier README.md pour les instructions de configuration.",
    );
    return;
  }

  const submitBtn = contactForm.querySelector(".btn");
  const btnText = submitBtn.querySelector(".btn-text");

  // Show loading state
  submitBtn.classList.add("loading");
  submitBtn.disabled = true;
  formStatus.style.display = "none";

  // Collect form data
  const formData = {
    from_name: document.getElementById("name").value,
    from_email: document.getElementById("email").value,
    subject: document.getElementById("subject").value,
    message: document.getElementById("message").value,
  };

  // Send email using EmailJS
  emailjs
    .send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, formData)
    .then(function (response) {
      console.log("SUCCESS!", response.status, response.text);
      showFormStatus(
        "success",
        "Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.",
      );
      contactForm.reset();
    })
    .catch(function (error) {
      console.error("FAILED...", error);
      showFormStatus(
        "error",
        "Une erreur est survenue lors de l'envoi du message. Veuillez réessayer ou me contacter directement via LinkedIn.",
      );
    })
    .finally(function () {
      // Remove loading state
      submitBtn.classList.remove("loading");
      submitBtn.disabled = false;
    });
});

// Show form status message
function showFormStatus(type, message) {
  formStatus.className = "form-status " + type;
  formStatus.textContent = message;
  formStatus.style.display = "block";

  // Auto-hide success message after 5 seconds
  if (type === "success") {
    setTimeout(() => {
      formStatus.style.display = "none";
    }, 5000);
  }
}

// ===== FORM VALIDATION =====
const formInputs = document.querySelectorAll(
  ".contact-form input, .contact-form textarea",
);

formInputs.forEach((input) => {
  input.addEventListener("blur", function () {
    if (this.value.trim() === "" && this.hasAttribute("required")) {
      this.style.borderColor = "#ef4444";
    } else {
      this.style.borderColor = "";
    }
  });

  input.addEventListener("input", function () {
    if (this.style.borderColor === "rgb(239, 68, 68)") {
      this.style.borderColor = "";
    }
  });
});

// Email validation
const emailInput = document.getElementById("email");
emailInput.addEventListener("blur", function () {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(this.value) && this.value.trim() !== "") {
    this.style.borderColor = "#ef4444";
    showFormStatus("error", "Veuillez entrer une adresse email valide.");
  } else {
    this.style.borderColor = "";
    if (formStatus.classList.contains("error")) {
      formStatus.style.display = "none";
    }
  }
});

// ===== SCROLL TO TOP BUTTON (Optional Enhancement) =====
function createScrollToTopButton() {
  const scrollBtn = document.createElement("button");
  scrollBtn.innerHTML = "↑";
  scrollBtn.className = "scroll-to-top";
  scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background-color: var(--primary-color);
        color: white;
        border: none;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 999;
    `;

  document.body.appendChild(scrollBtn);

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 500) {
      scrollBtn.style.opacity = "1";
      scrollBtn.style.visibility = "visible";
    } else {
      scrollBtn.style.opacity = "0";
      scrollBtn.style.visibility = "hidden";
    }
  });

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  scrollBtn.addEventListener("mouseenter", () => {
    scrollBtn.style.transform = "scale(1.1)";
  });

  scrollBtn.addEventListener("mouseleave", () => {
    scrollBtn.style.transform = "scale(1)";
  });
}

// Initialize scroll to top button
createScrollToTopButton();

// ===== CONSOLE MESSAGE =====
console.log(
  "%c👋 Bonjour !",
  "font-size: 20px; font-weight: bold; color: #2563eb;",
);
console.log(
  "%cMerci de visiter mon site. Si vous avez des questions, n'hésitez pas à me contacter !",
  "font-size: 14px; color: #64748b;",
);

// ===== PERFORMANCE OPTIMIZATION =====
// Lazy load images if any are added later
if ("loading" in HTMLImageElement.prototype) {
  const images = document.querySelectorAll('img[loading="lazy"]');
  images.forEach((img) => {
    img.src = img.dataset.src;
  });
} else {
  // Fallback for browsers that don't support lazy loading
  const script = document.createElement("script");
  script.src =
    "https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js";
  document.body.appendChild(script);
}

// ===== PREVENT FORM RESUBMISSION ON PAGE REFRESH =====
if (window.history.replaceState) {
  window.history.replaceState(null, null, window.location.href);
}
