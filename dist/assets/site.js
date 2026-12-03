const menu = document.querySelector(".menu-button");
const navigation = document.getElementById("main-nav");
const languageSwitch = document.querySelector(".language-switch");

if (languageSwitch) {
  const alternate = new URL(languageSwitch.href);
  alternate.search = window.location.search;
  alternate.hash = window.location.hash;
  languageSwitch.href = alternate.href;
}

if (menu && navigation) {
  menu.hidden = false;
  navigation.setAttribute("data-collapsible", "");
  function setMenu(open) {
    navigation.classList.toggle("is-open", open);
    menu.setAttribute("aria-expanded", String(open));
  }
  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menu.focus();
    }
  });
}

if ("IntersectionObserver" in window && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const scrollReveal = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-in-view");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.2, rootMargin: "0px 0px -32px" });
  const revealTargets = document.querySelectorAll([
    ".service-card",
    ".home-hero ~ .section > .wrap > .section-head",
    ".home-hero ~ .section .split > *",
    ".home-hero ~ .section .detail-grid:not(.detail-grid--stacked) > div",
    ".home-hero ~ .section .faq > div:last-child",
    ".home-hero ~ .cta-band .cta-inner"
  ].join(", "));
  revealTargets.forEach((target) => scrollReveal.observe(target));
}

const heroControls = document.querySelector(".hero-slide-controls");
if (heroControls) {
  const slides = [...document.querySelectorAll(".home-hero-image")];
  const selectors = [...heroControls.querySelectorAll(".hero-slide-selector")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeSlide = 0;
  let manuallySelected = false;

  function showSlide(nextSlide) {
    slides[activeSlide].setAttribute("aria-hidden", "true");
    selectors[activeSlide].setAttribute("aria-pressed", "false");
    activeSlide = nextSlide;
    slides[activeSlide].removeAttribute("aria-hidden");
    selectors[activeSlide].setAttribute("aria-pressed", "true");
  }

  selectors.forEach((selector, index) => {
    selector.addEventListener("click", () => {
      manuallySelected = true;
      showSlide(index);
    });
  });

  window.setInterval(() => {
    if (!document.hidden && !reducedMotion.matches && !manuallySelected && !heroControls.contains(document.activeElement)) {
      showSlide((activeSlide + 1) % slides.length);
    }
  }, 3500);
  heroControls.hidden = false;
}

const form = document.getElementById("quote-form");
if (form) {
  if (document.documentElement.lang === "ar") {
    const messages = {
      valueMissing: "يرجى إكمال هذا الحقل.",
      typeMismatch: "يرجى إدخال عنوان بريد إلكتروني صالح.",
      badInput: "يرجى إدخال رقم صالح.",
      rangeUnderflow: "يرجى إدخال عدد لا يقل عن ١.",
      stepMismatch: "يرجى إدخال عدد صحيح."
    };
    form.addEventListener("invalid", ({ target }) => {
      const rule = Object.keys(messages).find((key) => target.validity[key]);
      if (rule) target.setCustomValidity(messages[rule]);
    }, true);
    form.addEventListener("input", ({ target }) => target.setCustomValidity(""));
  }
  const params = new URLSearchParams(window.location.search);
  const city = document.getElementById("quote-city");
  const requestedCity = params.get("city");
  if (Array.from(city.options).some((option) => option.value === requestedCity)) {
    city.value = requestedCity;
  }
  if (params.get("offer") === "operation-free") {
    const requirements = form.elements.namedItem("Additional requirements");
    if (!requirements.value) requirements.value = form.dataset.offerMessage;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = Array.from(new FormData(form))
      .filter(([, value]) => value.trim())
      .map(([name, value]) => {
        const field = form.elements.namedItem(name);
        const label = field.labels[0].firstElementChild.textContent;
        const displayValue = field.selectedOptions?.[0]?.textContent ?? value;
        return `${label}: ${displayValue.trim()}`;
      });
    const brief = [form.dataset.briefTitle, "", ...fields].join("\n");
    const status = document.getElementById("form-status");
    if (event.submitter?.value === "email" && form.dataset.email) {
      window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(form.dataset.briefTitle)}&body=${encodeURIComponent(brief)}`;
      status.textContent = form.dataset.emailStatus;
      return;
    }
    const download = document.createElement("a");
    download.href = URL.createObjectURL(new Blob([brief], { type: "text/plain;charset=utf-8" }));
    download.download = form.dataset.briefFilename;
    document.body.append(download);
    download.click();
    download.remove();
    const url = download.href;
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = form.dataset.downloadStatus;
  });

  form.querySelectorAll('button[type="submit"]').forEach((button) => {
    button.disabled = false;
  });
}
