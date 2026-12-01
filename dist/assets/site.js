const menu = document.querySelector(".menu-button");
const navigation = document.getElementById("main-nav");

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
  const cards = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-in-view");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.2 });
  document.querySelectorAll(".service-card").forEach((card) => cards.observe(card));
}

const form = document.getElementById("quote-form");
if (form) {
  const params = new URLSearchParams(window.location.search);
  const city = document.getElementById("quote-city");
  const requestedCity = params.get("city");
  if (Array.from(city.options).some((option) => option.value === requestedCity)) {
    city.value = requestedCity;
  }
  if (params.get("offer") === "operation-free") {
    document.getElementById("operation-note").hidden = false;
    const requirements = form.elements.namedItem("Additional requirements");
    if (!requirements.value) requirements.value = "I’d like to learn more about Operations Free.";
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = Array.from(new FormData(form), ([label, value]) => [label, value.trim()]);
    const brief = ["Warehouse quote request", "", ...fields
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`)].join("\n");
    const status = document.getElementById("form-status");
    if (event.submitter?.value === "email" && form.dataset.email) {
      window.location.href = `mailto:${form.dataset.email}?subject=Warehouse%20quote%20request&body=${encodeURIComponent(brief)}`;
      status.textContent = "Review and send the draft in your email app.";
      return;
    }
    const download = document.createElement("a");
    download.href = URL.createObjectURL(new Blob([brief], { type: "text/plain;charset=utf-8" }));
    download.download = "warehouse-quote-request.txt";
    document.body.append(download);
    download.click();
    download.remove();
    const url = download.href;
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = "Your brief is ready to download.";
  });

  form.querySelectorAll('button[type="submit"]').forEach((button) => {
    button.disabled = false;
  });
}
