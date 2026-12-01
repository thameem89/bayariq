import { writeFileSync } from "node:fs";
import { company } from "./company.mjs";
import { services, process, questions } from "./content.mjs";

const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

const name = escape(company.name);
const nav = [
  ["Home", "index.html"], ["Solutions", "solutions.html"], ["About", "about.html"],
  ["Locations", "locations.html"], ["Contact", "contact.html"]
];
const quote = "contact.html#quote";
const whatsapp = "https://wa.me/" + encodeURIComponent(company.whatsappNumber);
const button = (label, href, style = "primary") =>
  `<a class="button button--${style}" href="${href}">${label}</a>`;
const photo = (file, alt, attributes = 'loading="lazy"') =>
  `<img src="assets/${file}" alt="${escape(alt)}" ${attributes}>`;
const logo = (file) => `<a class="brand" href="index.html"><img src="${escape(file)}" alt="${name}"></a>`;
const links = (active) => nav.map(([label, href]) =>
  `<a href="${href}"${href === active ? ' aria-current="page"' : ""}>${label}</a>`).join("");
const details = [
  company.email && `<a href="mailto:${escape(company.email)}">${escape(company.email)}</a>`,
  company.phone && `<a href="tel:${escape(company.phone.replace(/[^+\d]/g, ""))}">${escape(company.phone)}</a>`,
  company.address && `<span>${escape(company.address)}</span>`
].filter(Boolean);

function page(file, title, description, active, main) {
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(description)}">
  ${company.draft ? '<meta name="robots" content="noindex, nofollow">' : ""}
  <meta name="theme-color" content="#0b2345">
  <title>${escape(title)} | ${name}</title>
  <link rel="icon" href="${escape(company.favicon)}">
  <link rel="stylesheet" href="assets/site.css">
  <script src="assets/site.js" defer></script>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="topline"><div class="wrap topline-inner"><span>Warehousing &amp; logistics</span><span>Saudi Arabia</span></div></div>
    <div class="wrap header-inner">
      ${logo(company.logo)}
      <button type="button" class="menu-button" aria-expanded="false" aria-controls="main-nav" hidden>Menu</button>
      <nav id="main-nav" class="main-nav" aria-label="Main navigation">${links(active)}</nav>
      ${button("Request a quote", quote, "nav")}
    </div>
  </header>
  <main id="main">${main}</main>
  <footer class="site-footer">
    <div class="wrap footer-main">
      <div>${logo(company.reverseLogo)}<p>Warehousing and logistics in Saudi Arabia.</p></div>
      <nav aria-label="Footer navigation">${links(active)}</nav>
      ${details.length ? `<div class="footer-contact">${details.join("")}</div>` : ""}
    </div>
    <div class="wrap footer-bottom"><small>© ${new Date().getUTCFullYear()} ${name}</small>${company.draft ? "<small>Website draft · Facility images are illustrative</small>" : ""}</div>
  </footer>
  <nav class="floating-actions" aria-label="Quick actions">
    <a class="floating-action floating-action--offer" href="${quote}">
      <span class="floating-action-mark" aria-hidden="true">✦</span>
      <span>Get a quote</span>
    </a>
    <a class="floating-action floating-action--whatsapp" href="${whatsapp}">
      <img class="floating-action-logo" src="assets/whatsapp-logo.png" alt="" width="32" height="32">
      <span>WhatsApp</span>
    </a>
  </nav>
</body>
</html>`;
  writeFileSync(new URL(`dist/${file}`, import.meta.url), html);
}

const label = (value) => `<p class="eyebrow">${value}</p>`;
const offerMessages = `
  <span class="operation-marquee-message"><span class="operation-siren" aria-hidden="true"></span><span>Operation Free</span></span>
  <span class="operation-marquee-message"><span class="operation-siren" aria-hidden="true"></span><span lang="ar" dir="rtl">عمليات مجانية</span></span>`;
const sectionHead = (kicker, title, intro) => `<div class="section-head">${label(kicker)}<h2>${title}</h2>${intro ? `<p>${intro}</p>` : ""}</div>`;
const stats = (items, className = "") => `<dl class="detail-grid ${className}">${items.map(([title, detail]) => `<div><dt>${title}</dt><dd>${detail}</dd></div>`).join("")}</dl>`;
const cards = (list) => `<div class="service-grid">${list.map((service) => `<article class="service-card">
  <a href="${service.key}.html" class="service-link">
    <div class="service-image">${photo(service.image, service.alt)}</div>
    <div class="service-copy"><h3>${service.title}</h3><p>${service.summary}</p><span>Explore ${service.title.toLowerCase()}</span></div>
  </a>
</article>`).join("")}</div>`;
const cta = () => `<section class="cta-band"><div class="wrap cta-inner"><div>${label("Storage enquiries")}<h2>Tell us what you need to store.</h2><p>Start with your inventory, preferred location and timing.</p></div>${button("Prepare a quote request", quote)}</div></section>`;

function innerHero(kicker, title, intro, image, alt, parent = "") {
  return `<section class="inner-hero"><div class="wrap inner-grid">
    <div><nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span>${parent ? '<a href="solutions.html">Solutions</a><span aria-hidden="true">/</span>' : ""}<span aria-current="page">${kicker}</span></nav>
    ${label(kicker)}<h1>${title}</h1><p class="hero-lead">${intro}</p></div>${image ? photo(image, alt, 'fetchpriority="high"') : ""}
  </div></section>`;
}

page("index.html", "Warehousing & logistics in Saudi Arabia", "Explore warehousing, specialist storage and logistics planning in Saudi Arabia.", "index.html", `
  <section class="home-hero" aria-labelledby="home-title">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="eyebrow hero-caption">A vision for A better Deal.</p>
        <h1 id="home-title">Make room<br class="hero-line-break"> <em>for what’s next.</em></h1>
        <p class="hero-lead">Explore flexible warehouse space, specialist storage and distribution planning for your inventory.</p>
        <p class="operation-marquee">
          <strong class="operation-marquee-track">
            <span class="operation-marquee-group">${offerMessages}</span>
            <span class="operation-marquee-group operation-marquee-repeat" aria-hidden="true">${offerMessages}</span>
          </strong>
        </p>
        <div class="hero-actions">
          ${button("Chat on WhatsApp", whatsapp, "whatsapp")}
          ${button("Explore storage solutions", "solutions.html", "outline")}
        </div>
      </div>
      <figure class="hero-visual">
        ${photo("hero.jpg", "Illustrative warehouse loading docks with delivery trucks", 'class="home-hero-image" fetchpriority="high"')}
        <span class="hero-frame" aria-hidden="true"></span>
      </figure>
    </div>
  </section>
  <div class="capability-strip"><div class="wrap capability-inner">
    <span>Specialist storage</span><span>Inventory handling</span><span>Distribution planning</span>
  </div></div>
  <section class="section solutions-section"><div class="wrap">
    ${sectionHead("Storage solutions", "Storage for your industry", "Start with the requirements of the products you need to store.")}
    ${cards(services)}
  </div></section>
  <section class="section section--white"><div class="wrap split">
    ${photo("warehouse.jpg", "Illustrative warehouse aisle with pallet racks")}
    <div>${sectionHead("Warehousing &amp; 3PL", "From inbound to dispatch", "Plan how your goods are received, tracked, stored and prepared for delivery.")}
    ${stats([["Receiving & handling", "Map inbound schedules and product checks."], ["Inventory visibility", "Set requirements for stock reporting and rotation."], ["Distribution", "Plan dispatch around routes and delivery schedules."]], "detail-grid--stacked")}
    ${button("About our approach", "about.html", "line")}</div>
  </div></section>
  <section class="section"><div class="wrap">
    ${sectionHead("Getting started", "Plan your storage in three steps")}
    ${stats(process)}
  </div></section>
  <section class="section section--white"><div class="wrap faq">
    ${sectionHead("FAQ", "Common questions")}
    <div>${questions.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join("")}</div>
  </div></section>
  ${cta()}
`);

page("solutions.html", "Storage solutions", "Explore medical, food, cosmetics and cold storage planning.", "solutions.html", `
  ${innerHero("Solutions", "Storage solutions by product type", "Match your inventory to the storage conditions, handling routines and reporting it needs.", "warehouse.jpg", "Illustrative pallet storage and handling area")}
  <section class="section"><div class="wrap">${sectionHead("Specialist warehousing", "Explore storage categories")}${cards(services)}</div></section>${cta()}
`);

for (const service of services) {
  page(`${service.key}.html`, service.title, service.summary, "solutions.html", `
    ${innerHero(service.title, service.title, service.intro, service.image, service.alt, true)}
    <section class="section"><div class="wrap">${sectionHead("Planning considerations", "What to include in your brief")}${stats(service.points)}</div></section>
    <section class="related"><div class="wrap related-inner"><h2>Other storage solutions</h2><div>${services.filter((item) => item !== service).map((item) => button(item.title, `${item.key}.html`, "line")).join("")}</div></div></section>
    ${cta()}
  `);
}

page("about.html", "About", "Read about the warehousing and logistics planning approach.", "about.html", `
  ${innerHero("About", `About ${name}`, "A warehousing and logistics site built around the storage conditions, inventory handling and distribution your products require.", "warehouse.jpg", "Illustrative pallet racks inside a warehouse")}
  <section class="section"><div class="wrap">${sectionHead("Our approach", "From requirements to receiving")}${stats(process)}</div></section>
  ${cta()}
`);

page("locations.html", "Locations", "Explore cities to include in a Saudi warehouse brief.", "locations.html", `
  ${innerHero("Locations", "Plan around your Saudi routes", "Start with your preferred city, inbound routes and delivery destinations.", "hero.jpg", "Illustrative warehouse exterior and loading docks")}
  <section class="section"><div class="wrap">
    ${sectionHead("Location planning", "Cities to consider", "Confirm facility addresses and availability when reviewing a storage plan.")}
    <div class="location-grid">${company.markets.map((city) => `<article><h3>${escape(city)}</h3>${button(`Include ${escape(city)} in your brief`, `contact.html?city=${encodeURIComponent(city)}#quote`, "line")}</article>`).join("")}</div>
  </div></section>${cta()}
`);

page("contact.html", "Request a warehouse quote", "Prepare a warehouse quote request with your inventory and storage requirements.", "contact.html", `
  ${innerHero("Contact", "Request a warehouse quote", "Prepare a brief with your product category, preferred city and approximate volume.")}
  <section class="section" id="quote"><div class="wrap contact-grid">
    <div>${sectionHead("Quote request", "Tell us about your inventory", company.email ? "Download a copy of your brief or open it in your email app." : "You can download a copy of your brief. Contact details are pending.")}${details.length ? `<div class="contact-list">${details.join("")}</div>` : ""}</div>
    <form id="quote-form" aria-describedby="form-status"${company.email ? ` data-email="${escape(company.email)}"` : ""}>
      <label>Name<input name="Name" autocomplete="name" required maxlength="120"></label>
      <label>Company<input name="Company" autocomplete="organization" maxlength="120"></label>
      <label>Email<input name="Email" type="email" autocomplete="email" required maxlength="160"></label>
      <label>Preferred city<select name="Preferred city" id="quote-city" required>
        <option value="">Select a city</option>${company.markets.map((city) => `<option>${escape(city)}</option>`).join("")}<option>Other</option>
      </select></label>
      <label>Storage type<select name="Storage type" required><option value="">Select storage type</option>${services.map(({ title }) => `<option>${title}</option>`).join("")}<option>General warehousing / 3PL</option></select></label>
      <label>Estimated pallet count<input name="Estimated pallet count" type="number" min="1" step="1"></label>
      <label class="form-wide">Additional requirements<textarea name="Additional requirements" rows="4" maxlength="2000" placeholder="Start date, temperature range or handling needs"></textarea></label>
      <div class="form-wide form-actions"><button class="button button--primary" type="submit" value="download" disabled>Download brief</button>${company.email ? '<button class="button button--line" type="submit" value="email" disabled>Open in email app</button>' : ""}</div>
      <noscript class="form-wide">Enable JavaScript to prepare a quote brief.</noscript>
      <p class="form-wide" id="form-status" role="status">Your information stays in this form until you choose an action.</p>
    </form>
  </div></section>
`);
