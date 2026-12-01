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

const form = document.getElementById("quote-form");
if (form) {
  const city = document.getElementById("quote-city");
  const requestedCity = new URLSearchParams(window.location.search).get("city");
  if (Array.from(city.options).some((option) => option.value === requestedCity)) {
    city.value = requestedCity;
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
