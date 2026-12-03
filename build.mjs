import { mkdirSync, writeFileSync } from "node:fs";
import { company } from "./company.mjs";
import { services as serviceContent, process as processContent, questions as questionContent } from "./content.mjs";
import { arabic } from "./arabic.mjs";

const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

function renderSite(locale) {
  const rtl = locale === "ar";
  const t = (english) => {
    if (!rtl) return english;
    const translation = arabic.get(english);
    if (translation === undefined) throw new Error(`Missing Arabic translation: ${english}`);
    return translation;
  };
  const translatePairs = (pairs) => pairs.map(([title, description]) => [t(title), t(description)]);
  const services = serviceContent.map((service) => ({
    ...service,
    title: t(service.title),
    alt: t(service.alt),
    summary: t(service.summary),
    intro: t(service.intro),
    points: translatePairs(service.points)
  }));
  const process = translatePairs(processContent);
  const questions = translatePairs(questionContent);
  const asset = (file) => rtl ? `/${file}` : file;
  const path = (file) => rtl ? `/ar/${file === "index.html" ? "" : file}` : file;
  const name = escape(t(company.name));
  const nav = [
    ["Home", "index.html"], ["Solutions", "solutions.html"], ["About", "about.html"],
    ["Locations", "locations.html"], ["Contact", "contact.html"]
  ];
  const quote = path("contact.html#quote");
  const whatsapp = "https://wa.me/" + encodeURIComponent(company.whatsappNumber);
  const button = (label, href, style = "primary") =>
    `<a class="button button--${style}" href="${href}">${label}</a>`;
  const photo = (file, alt, attributes = 'loading="lazy"') =>
    `<img src="${asset(`assets/${file}`)}" alt="${escape(alt)}" ${attributes}>`;
  const logo = (file) => `<a class="brand" href="${path("index.html")}"><img src="${escape(asset(file))}" alt="${name}"></a>`;
  const links = (active) => nav.map(([label, href]) =>
    `<a href="${path(href)}"${href === active ? ' aria-current="page"' : ""}>${t(label)}</a>`).join("");
  const details = [
    company.email && `<a dir="ltr" href="mailto:${escape(company.email)}">${escape(company.email)}</a>`,
    company.phone && `<a dir="ltr" href="tel:${escape(company.phone.replace(/[^+\d]/g, ""))}">${escape(company.phone)}</a>`,
    company.address && `<span>${escape(company.address)}</span>`
  ].filter(Boolean);

  function page(file, title, description, active, main) {
    const alternateLocale = rtl ? "en" : "ar";
    const alternate = `${rtl ? "/" : "/ar/"}${file === "index.html" ? "" : file}`;
    const html = `<!doctype html>
<html lang="${locale}"${rtl ? ' dir="rtl"' : ""}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(description)}">
  ${company.draft ? '<meta name="robots" content="noindex, nofollow">' : ""}
  <meta name="theme-color" content="#131f46">
  <title>${escape(title)} | ${name}</title>
  <link rel="icon" href="${escape(asset(company.favicon))}">
  <link rel="alternate" hreflang="${alternateLocale}" href="${alternate}">
  <link rel="stylesheet" href="${asset("assets/site.css")}">
  <script src="${asset("assets/site.js")}" defer></script>
</head>
<body>
  <a class="skip" href="#main">${t("Skip to content")}</a>
  <header class="site-header">
    <div class="topline"><div class="wrap topline-inner"><span>${t("Warehousing &amp; logistics")}</span><span>${t("Saudi Arabia")}</span></div></div>
    <div class="wrap header-inner">
      ${logo(company.logo)}
      <a class="language-switch" href="${alternate}" lang="${alternateLocale}" hreflang="${alternateLocale}" dir="${rtl ? "ltr" : "rtl"}">${rtl ? "English" : "العربية"}</a>
      <button type="button" class="menu-button" aria-expanded="false" aria-controls="main-nav" hidden>${t("Menu")}</button>
      <nav id="main-nav" class="main-nav" aria-label="${escape(t("Main navigation"))}">${links(active)}</nav>
      ${button(t("Request a quote"), quote, "nav")}
    </div>
  </header>
  <main id="main">${main}</main>
  <footer class="site-footer">
    <div class="wrap footer-main">
      <div>${logo(company.reverseLogo)}<p>${t("Warehousing and logistics in Saudi Arabia.")}</p></div>
      <nav aria-label="${escape(t("Footer navigation"))}">${links(active)}</nav>
      ${details.length ? `<div class="footer-contact">${details.join("")}</div>` : ""}
    </div>
    <div class="wrap footer-bottom"><small>© ${new Date().getUTCFullYear()} ${name}</small>${company.draft ? `<small>${t("Website draft · Facility images are illustrative")}</small>` : ""}</div>
  </footer>
  <nav class="floating-actions" aria-label="${escape(t("Quick actions"))}">
    <a class="floating-action floating-action--offer" href="${quote}">
      <span class="floating-action-mark" aria-hidden="true">✦</span>
      <span>${t("Get a quote")}</span>
    </a>
    <a class="floating-action floating-action--whatsapp" href="${whatsapp}">
      <img class="floating-action-logo" src="${asset("assets/whatsapp-logo.png")}" alt="" width="32" height="32">
      <span>${t("WhatsApp")}</span>
    </a>
  </nav>
</body>
</html>`;
    writeFileSync(new URL(`dist/${rtl ? "ar/" : ""}${file}`, import.meta.url), html);
  }

  const label = (value) => `<p class="eyebrow">${value}</p>`;
  const offerMessage = (text, language, direction) =>
    `<span class="operation-marquee-message"><span class="operation-siren" aria-hidden="true"></span><span lang="${language}" dir="${direction}">${text}</span></span>`;
  const arabicOffer = offerMessage("عمليات مجانية", "ar", "rtl");
  const offerMessages = rtl ? arabicOffer : offerMessage("Operation Free", "en", "ltr") + arabicOffer;
  const sectionHead = (kicker, title, intro) => `<div class="section-head">${label(kicker)}<h2>${title}</h2>${intro ? `<p>${intro}</p>` : ""}</div>`;
  const stats = (items, className = "") => `<dl class="detail-grid ${className}">${items.map(([title, detail]) => `<div><dt>${title}</dt><dd>${detail}</dd></div>`).join("")}</dl>`;
  const cards = (list) => `<div class="service-grid">${list.map((service) => `<article class="service-card">
  <a href="${path(`${service.key}.html`)}" class="service-link">
    <div class="service-image">${photo(service.image, service.alt)}</div>
    <div class="service-copy"><h3>${service.title}</h3><p>${service.summary}</p><span>${rtl ? t("Explore service") : `Explore ${service.title.toLowerCase()}`}</span></div>
  </a>
</article>`).join("")}</div>`;
  const cta = () => `<section class="cta-band"><div class="wrap cta-inner"><div>${label(t("Storage enquiries"))}<h2>${t("Tell us what you need to store.")}</h2><p>${t("Start with your inventory, preferred location and timing.")}</p></div>${button(t("Prepare a quote request"), quote)}</div></section>`;

  function innerHero(kicker, title, intro, image, alt, parent = "") {
    return `<section class="inner-hero"><div class="wrap inner-grid">
    <div><nav class="breadcrumb" aria-label="${escape(t("Breadcrumb"))}"><a href="${path("index.html")}">${t("Home")}</a><span aria-hidden="true">/</span>${parent ? `<a href="${path("solutions.html")}">${t("Solutions")}</a><span aria-hidden="true">/</span>` : ""}<span aria-current="page">${kicker}</span></nav>
    ${label(kicker)}<h1>${title}</h1><p class="hero-lead">${intro}</p></div>${image ? photo(image, alt, 'fetchpriority="high"') : ""}
  </div></section>`;
  }

  const heroPhotos = [
    ["hero-forklift-operator.jpg", "Illustration of a uniformed BayariQ worker moving a pallet by forklift", "Show forklift operator"],
    ["hero-warehouse-dispatch.jpg", "Illustration of a uniformed BayariQ worker scanning cartons beside a forklift lane", "Show warehouse dispatch"],
    ["hero-loading-dock.jpg", "Illustration of uniformed BayariQ workers loading a truck by forklift", "Show truck loading"],
    ["hero-rack-handling.jpg", "Illustration of a uniformed BayariQ forklift operator handling a pallet by the storage racks", "Show pallet storage"],
    ["hero-pallet-staging.jpg", "Illustration of a uniformed BayariQ worker checking a pallet in the receiving area", "Show inbound receiving"]
  ];

  page("index.html", t("Warehousing & logistics in Saudi Arabia"), t("Explore warehousing, specialist storage and logistics planning in Saudi Arabia."), "index.html", `
  <section class="home-hero" aria-labelledby="home-title">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="eyebrow hero-caption">${t("A vision for a better deal.")}</p>
        <h1 id="home-title">${t("Make room")}<br class="hero-line-break"> <em>${t("for what’s next.")}</em></h1>
        <p class="hero-lead">${t("Explore flexible warehouse space, specialist storage and distribution planning for your inventory.")}</p>
        <p class="operation-marquee">
          <strong class="operation-marquee-track">
            <span class="operation-marquee-group">${offerMessages}</span>
            <span class="operation-marquee-group operation-marquee-repeat" aria-hidden="true">${offerMessages}</span>
          </strong>
        </p>
        <div class="hero-actions">
          ${button(t("Chat on WhatsApp"), whatsapp, "whatsapp")}
          ${button(t("Explore storage solutions"), path("solutions.html"), "outline")}
        </div>
      </div>
      <figure class="hero-visual">
        <div class="hero-slides">
          ${heroPhotos.map(([file, alt], index) => photo(file, t(alt),
            `class="home-hero-image" width="1440" height="960" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy" aria-hidden="true"'}`
          )).join("\n          ")}
        </div>
        <span class="hero-frame" aria-hidden="true"></span>
        <div class="hero-slide-controls" hidden>
          ${heroPhotos.map(([, , label], index) =>
            `<button class="hero-slide-selector" type="button" aria-pressed="${index === 0}" aria-label="${escape(t(label))}"></button>`
          ).join("\n          ")}
        </div>
      </figure>
    </div>
  </section>
  <div class="capability-strip"><div class="wrap capability-inner">
    <strong>${t("Customs Clearance")}</strong><strong>${t("Storage")}</strong><strong>${t("Delivery")}</strong>
  </div></div>
  <section class="section solutions-section"><div class="wrap">
    ${sectionHead(t("Storage solutions"), t("Storage for your industry"), t("Start with the requirements of the products you need to store."))}
    ${cards(services)}
  </div></section>
  <section class="section section--white"><div class="wrap split">
    ${photo("warehouse.jpg", t("Illustrative warehouse aisle with pallet racks"))}
    <div>${sectionHead(t("Warehousing &amp; 3PL"), t("From inbound to dispatch"), t("Plan how your goods are received, tracked, stored and prepared for delivery."))}
    ${stats([[t("Receiving & handling"), t("Map inbound schedules and product checks.")], [t("Inventory visibility"), t("Set requirements for stock reporting and rotation.")], [t("Distribution"), t("Plan dispatch around routes and delivery schedules.")]], "detail-grid--stacked")}
    ${button(t("About our approach"), path("about.html"), "line")}</div>
  </div></section>
  <section class="section"><div class="wrap">
    ${sectionHead(t("Getting started"), t("Plan your storage in three steps"))}
    ${stats(process)}
  </div></section>
  <section class="section section--white"><div class="wrap faq">
    ${sectionHead(t("FAQ"), t("Common questions"))}
    <div>${questions.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join("")}</div>
  </div></section>
  ${cta()}
  `);

  page("solutions.html", t("Storage solutions"), t("Explore medical, food, cosmetics and cold storage planning."), "solutions.html", `
  ${innerHero(t("Solutions"), t("Storage solutions by product type"), t("Match your inventory to the storage conditions, handling routines and reporting it needs."), "warehouse.jpg", t("Illustrative pallet storage and handling area"))}
  <section class="section"><div class="wrap">${sectionHead(t("Specialist warehousing"), t("Explore storage categories"))}${cards(services)}</div></section>${cta()}
  `);

  for (const service of services) {
    page(`${service.key}.html`, service.title, service.summary, "solutions.html", `
    ${innerHero(service.title, service.title, service.intro, service.image, service.alt, true)}
    <section class="section"><div class="wrap">${sectionHead(t("Planning considerations"), t("What to include in your brief"))}${stats(service.points)}</div></section>
    <section class="related"><div class="wrap related-inner"><h2>${t("Other storage solutions")}</h2><div>${services.filter((item) => item !== service).map((item) => button(item.title, path(`${item.key}.html`), "line")).join("")}</div></div></section>
    ${cta()}
    `);
  }

  page("about.html", t("About"), t("Read about the warehousing and logistics planning approach."), "about.html", `
  ${innerHero(t("About"), t("About {name}").replace("{name}", () => name), t("A warehousing and logistics site built around the storage conditions, inventory handling and distribution your products require."), "warehouse.jpg", t("Illustrative pallet racks inside a warehouse"))}
  <section class="section"><div class="wrap">${sectionHead(t("Our approach"), t("From requirements to receiving"))}${stats(process)}</div></section>
  ${cta()}
  `);

  page("locations.html", t("Locations"), t("Explore cities to include in a Saudi warehouse brief."), "locations.html", `
  ${innerHero(t("Locations"), t("Plan around your Saudi routes"), t("Start with your preferred city, inbound routes and delivery destinations."), "hero.jpg", t("Illustrative warehouse exterior and loading docks"))}
  <section class="section"><div class="wrap">
    ${sectionHead(t("Location planning"), t("Cities to consider"), t("Confirm facility addresses and availability when reviewing a storage plan."))}
    <div class="location-grid">${company.markets.map((city) => `<article><h3>${escape(t(city))}</h3>${button(t("Include {city} in your brief").replace("{city}", () => escape(t(city))), path(`contact.html?city=${encodeURIComponent(city)}#quote`), "line")}</article>`).join("")}</div>
  </div></section>${cta()}
  `);

  page("contact.html", t("Request a warehouse quote"), t("Prepare a warehouse quote request with your inventory and storage requirements."), "contact.html", `
  ${innerHero(t("Contact"), t("Request a warehouse quote"), t("Prepare a brief with your product category, preferred city and approximate volume."))}
  <section class="section" id="quote"><div class="wrap contact-grid">
    <div>${sectionHead(t("Quote request"), t("Tell us about your inventory"), company.email ? t("Download a copy of your brief or open it in your email app.") : t("You can download a copy of your brief. Contact details are pending."))}${details.length ? `<div class="contact-list">${details.join("")}</div>` : ""}</div>
    <form id="quote-form" aria-describedby="form-status"
      data-brief-title="${escape(t("Warehouse quote request"))}"
      data-brief-filename="${escape(t("warehouse-quote-request.txt"))}"
      data-email-status="${escape(t("Review and send the draft in your email app."))}"
      data-download-status="${escape(t("Your brief is ready to download."))}"
      data-offer-message="${escape(t("I’d like to learn more about Operations Free."))}"${company.email ? ` data-email="${escape(company.email)}"` : ""}>
      <label><span>${t("Name")}</span><input name="Name" autocomplete="name" required maxlength="120"></label>
      <label><span>${t("Company")}</span><input name="Company" autocomplete="organization" maxlength="120"></label>
      <label><span>${t("Email")}</span><input name="Email" type="email" dir="ltr" autocomplete="email" required maxlength="160"></label>
      <label><span>${t("Preferred city")}</span><select name="Preferred city" id="quote-city" required>
        <option value="">${t("Select a city")}</option>${company.markets.map((city) => `<option value="${escape(city)}">${escape(t(city))}</option>`).join("")}<option value="Other">${t("Other")}</option>
      </select></label>
      <label><span>${t("Storage type")}</span><select name="Storage type" required><option value="">${t("Select storage type")}</option>${services.map(({ title }) => `<option>${title}</option>`).join("")}<option>${t("General warehousing / 3PL")}</option></select></label>
      <label><span>${t("Estimated pallet count")}</span><input name="Estimated pallet count" type="number" min="1" step="1"></label>
      <label class="form-wide"><span>${t("Additional requirements")}</span><textarea name="Additional requirements" rows="4" maxlength="2000" placeholder="${escape(t("Start date, temperature range or handling needs"))}"></textarea></label>
      <div class="form-wide form-actions"><button class="button button--primary" type="submit" value="download" disabled>${t("Download brief")}</button>${company.email ? `<button class="button button--line" type="submit" value="email" disabled>${t("Open in email app")}</button>` : ""}</div>
      <noscript class="form-wide">${t("Enable JavaScript to prepare a quote brief.")}</noscript>
      <p class="form-wide" id="form-status" role="status">${t("Your information stays in this form until you choose an action.")}</p>
    </form>
  </div></section>
  `);
}

mkdirSync(new URL("dist/ar/", import.meta.url), { recursive: true });
renderSite("en");
renderSite("ar");
