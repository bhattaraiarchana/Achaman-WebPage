// assets/js/main.js

// ---------- CONFIG (public contact links only) ----------
const WHATSAPP_NUMBER = "9779848023682";
// TODO: add the official Facebook page URL only after it is verified; do not show broken public social links.
const THEME_STORAGE_KEY = "achamanTheme";
const LANGUAGE_STORAGE_KEY = "achamanLanguage";
let currentLanguage = "en";
let siteContent = null;

const PUBLIC_NOTICES = [
  {
    title: "Teacher training collaboration notice",
    category: "Training",
    date: "2026-06-10",
    priority: "Urgent",
    message: "Placeholder notice for upcoming teacher capacity-building collaboration with schools and local governments.",
    targetPage: "programs.html",
    cta: "View program"
  },
  {
    title: "Research support orientation",
    category: "Research",
    date: "2026-06-18",
    priority: "Normal",
    message: "Placeholder announcement for research design, tools and documentation support sessions.",
    targetPage: "research-innovation.html",
    cta: "Learn more"
  },
  {
    title: "Proposal writing clinic",
    category: "Proposal Writing",
    date: "2026-06-25",
    priority: "Normal",
    message: "Placeholder notice for NGOs, INGOs and education partners seeking proposal-writing support.",
    targetPage: "research-innovation.html",
    cta: "See details"
  },
  {
    title: "Shikshak Sewa support session",
    category: "Shikshak Sewa",
    date: "2026-07-02",
    priority: "Normal",
    message: "Placeholder notice for learner-focused Shikshak Sewa Aayog preparation as a sub-program.",
    targetPage: "programs.html",
    cta: "View support"
  },
  {
    title: "Academic workshop notice",
    category: "Workshop",
    date: "2026-07-12",
    priority: "Normal",
    message: "Placeholder update for future workshops and academic programs.",
    targetPage: "programs.html",
    cta: "View workshop"
  }
];

const GALLERY_ITEMS = [
  { title: "Teacher training session", caption: "Placeholder for classroom-focused professional development.", category: "Teacher Training", location: "Kathmandu", date: "2026", relatedProgram: "Teacher Training" },
  { title: "Municipality education program", caption: "Placeholder for local government collaboration activities.", category: "Municipality Programs", location: "Bagmati Province", date: "2026", relatedProgram: "Capacity Building" },
  { title: "NGO/INGO collaboration", caption: "Placeholder for partner-led education-development work.", category: "NGO/INGO Collaboration", location: "Nepal", date: "2026", relatedProgram: "Program Design" },
  { title: "Research activity", caption: "Placeholder for field research and documentation moments.", category: "Research Activities", location: "Field site", date: "2026", relatedProgram: "Research Support" },
  { title: "Academic workshop", caption: "Placeholder for workshops and academic support programs.", category: "Workshops", location: "Kathmandu", date: "2026", relatedProgram: "Workshop" },
  { title: "Shikshak Sewa class", caption: "Placeholder for learner-focused preparation support.", category: "Shikshak Sewa Classes", location: "Kathmandu", date: "2026", relatedProgram: "Shikshak Sewa" },
  { title: "Education event", caption: "Placeholder for public events and stakeholder gatherings.", category: "Events", location: "Nepal", date: "2026", relatedProgram: "Collaboration" }
];

const PROGRAMS = [
  { status: "upcoming", title: "Teacher professional development series", category: "Teacher Training", partnerType: "Municipality / School", partnerOrganization: "To be announced", location: "Kathmandu", districtProvince: "Bagmati Province", date: "Upcoming", summary: "Placeholder for a practical teacher capacity-building program.", cta: "Request collaboration" },
  { status: "upcoming", title: "Proposal writing clinic", category: "Proposal Writing", partnerType: "NGO / INGO", partnerOrganization: "Open for partners", location: "Online / Kathmandu", districtProvince: "Nepal", date: "Upcoming", summary: "Placeholder support program for concept notes, proposals and documentation.", cta: "Discuss proposal" },
  { status: "ongoing", title: "Research and documentation support", category: "Research", partnerType: "Education stakeholder", partnerOrganization: "Partner-led", location: "Field-based", districtProvince: "Nepal", date: "Ongoing", summary: "Placeholder for research design, field documentation and reporting support.", cta: "Learn more" },
  { status: "ongoing", title: "Academic workshop series", category: "Workshop", partnerType: "School / Teacher group", partnerOrganization: "To be updated", location: "Kathmandu", districtProvince: "Bagmati Province", date: "Ongoing", summary: "Placeholder for workshops and academic-support sessions.", cta: "View workshop" },
  { status: "completed", title: "Sample capacity-building program", category: "Teacher Training", partnerType: "Local government", partnerOrganization: "Sample partner", location: "Nepal", districtProvince: "To be updated", date: "Completed", summary: "Placeholder for completed training and reporting records.", cta: "View summary" },
  { status: "completed", title: "Shikshak Sewa support batch", category: "Shikshak Sewa", partnerType: "Learner group", partnerOrganization: "Internal sub-program", location: "Kathmandu", districtProvince: "Bagmati Province", date: "Completed", summary: "Placeholder for learner-focused support as one Achaman sub-program.", cta: "View notes" }
];


// ---------- THEME ----------
function readPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    // Preference storage is optional; keep the current page state if unavailable.
  }
}

function applyTheme(theme, persist = true) {
  const normalizedTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.classList.toggle("theme-dark", normalizedTheme === "dark");
  document.body.classList.remove("theme-light", "theme-dark");
  document.body.classList.add(normalizedTheme === "dark" ? "theme-dark" : "theme-light");

  if (persist) {
    savePreference(THEME_STORAGE_KEY, normalizedTheme);
  }

  const toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    toggle.textContent = normalizedTheme === "dark" ? "☀" : "🌙";
    toggle.setAttribute(
      "aria-label",
      normalizedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"
    );
  }
}

function initTheme() {
  const savedTheme = readPreference(THEME_STORAGE_KEY);
  applyTheme(savedTheme === "dark" ? "dark" : "light", false);

  const toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = document.body.classList.contains("theme-dark")
        ? "light"
        : "dark";
      applyTheme(next);
    });
  }
}

// ---------- LANGUAGE ----------
function applyLanguage(lang, persist = true) {
  const langKey = lang === "np" ? "np" : "en";
  currentLanguage = langKey;
  document.documentElement.setAttribute("lang", langKey === "np" ? "ne" : "en");

  if (persist) {
    savePreference(LANGUAGE_STORAGE_KEY, langKey);
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const t = translations[langKey] && translations[langKey][key];
    if (t) {
      el.textContent = t;
    }
  });

  document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
    const btnLang = btn.getAttribute("data-lang-toggle");
    btn.classList.toggle("active", btnLang === langKey);
  });
}

function initLanguage() {
  const savedLanguage = readPreference(LANGUAGE_STORAGE_KEY);
  applyLanguage(savedLanguage === "np" ? "np" : "en", false);

  document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang-toggle");
      applyLanguage(lang);
    });
  });
}

// ---------- NAVBAR ----------
function initNavbar() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  const links = document.querySelectorAll(".nav-link");

  links.forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) return;
    if (href === path || (path === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });

  const brand = document.querySelector(".brand");
  if (brand) {
    brand.addEventListener("click", () => {
      const current = window.location.pathname.split("/").pop();
      if (current === "" || current === "index.html") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        window.location.href = "index.html";
      }
    });
  }

  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }
}

// ---------- WHATSAPP ----------
function initWhatsAppFab() {
  const fab = document.querySelector(".whatsapp-fab");
  if (!fab) return;
  fab.addEventListener("click", () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

async function loadSiteContent() {
  try {
    const response = await fetch("/api/content", { cache: "no-store" });
    if (response.ok) {
      siteContent = await response.json();
    }
  } catch (error) {
    siteContent = null;
  }
}

function getNotices() {
  return Array.isArray(siteContent && siteContent.notices) ? siteContent.notices : PUBLIC_NOTICES;
}

function getGalleryItems() {
  return Array.isArray(siteContent && siteContent.gallery) ? siteContent.gallery : GALLERY_ITEMS;
}

function getPrograms() {
  return Array.isArray(siteContent && siteContent.programs) ? siteContent.programs : PROGRAMS;
}

function getServices() {
  return Array.isArray(siteContent && siteContent.services) ? siteContent.services : null;
}

function appendText(parent, tagName, text, className) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = text || "";
  parent.append(element);
  return element;
}

function appendLink(parent, href, text, className) {
  const link = document.createElement("a");
  link.href = href || "contact.html";
  link.textContent = text || "Learn more";
  if (className) link.className = className;
  parent.append(link);
  return link;
}

function noticeCardElement(notice) {
  const article = document.createElement("article");
  article.className = "notice-card";
  article.dataset.category = notice.category || "";

  const meta = document.createElement("div");
  meta.className = "notice-card-meta";
  appendText(meta, "span", notice.category);
  appendText(meta, "span", notice.date);

  appendText(article, "h3", notice.title);
  appendText(article, "p", notice.message);

  const footer = document.createElement("div");
  footer.className = "notice-card-footer";
  appendText(footer, "strong", notice.priority);
  appendLink(footer, notice.targetPage, notice.cta);

  article.prepend(meta);
  article.append(footer);
  return article;
}

function renderNotices(filter = "All") {
  const publicNotices = getNotices();
  const list = document.querySelector("[data-notice-list]");
  if (list) {
    const notices = publicNotices.filter((notice) => filter === "All" || notice.category === filter || notice.priority === filter);
    list.replaceChildren(...notices.map(noticeCardElement));
  }

  const latest = document.querySelector("[data-latest-notices]");
  if (latest) {
    latest.replaceChildren(...publicNotices.slice(0, 3).map(noticeCardElement));
  }

  const important = document.querySelector("[data-important-notice]");
  if (important) {
    const notice = publicNotices.find((item) => item.priority === "Urgent") || publicNotices[0];
    if (notice) {
      const title = document.createElement("strong");
      title.textContent = `${notice.priority || "Notice"}: ${notice.title || ""}`;
      const message = document.createElement("p");
      message.textContent = notice.message || "";
      const link = appendLink(document.createElement("div"), notice.targetPage, notice.cta, "btn btn-outline");
      important.replaceChildren(title, message, link);
    }
  }
}

function initNoticeFilters() {
  const buttons = document.querySelectorAll("[data-notice-filter]");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderNotices(button.getAttribute("data-notice-filter"));
    });
  });
}

function definitionRow(term, description) {
  const row = document.createElement("div");
  appendText(row, "dt", term);
  appendText(row, "dd", description);
  return row;
}

function galleryCardElement(item) {
  const article = document.createElement("article");
  article.className = "gallery-card";

  const imageBox = document.createElement("div");
  imageBox.className = "gallery-placeholder-box";
  const icon = document.createElement("i");
  icon.className = "fa-regular fa-image";
  imageBox.append(icon);

  const body = document.createElement("div");
  body.className = "gallery-card-body";
  appendText(body, "span", item.category);
  appendText(body, "h3", item.title);
  appendText(body, "p", item.caption);

  const details = document.createElement("dl");
  details.append(
    definitionRow("Location", item.location),
    definitionRow("Date", item.date),
    definitionRow("Program", item.relatedProgram)
  );
  body.append(details);
  article.append(imageBox, body);
  return article;
}

function renderGallery() {
  const galleryItems = getGalleryItems();
  const gallery = document.querySelector("[data-gallery-list]");
  if (gallery) {
    gallery.replaceChildren(...galleryItems.map(galleryCardElement));
  }

  const preview = document.querySelector("[data-gallery-preview]");
  if (preview) {
    preview.replaceChildren(...galleryItems.slice(0, 6).map(galleryCardElement));
  }
}

function renderPrograms() {
  const programs = getPrograms();
  document.querySelectorAll("[data-program-list]").forEach((container) => {
    const status = container.getAttribute("data-program-list");
    const cards = programs.filter((program) => program.status === status).map((program) => {
      const article = document.createElement("article");
      article.className = "program-card";
      const meta = document.createElement("div");
      meta.className = "program-card-meta";
      appendText(meta, "span", program.category);
      appendText(meta, "span", program.status);
      appendText(article, "h3", program.title);
      appendText(article, "p", program.summary);
      const details = document.createElement("dl");
      details.append(
        definitionRow("Partner type", program.partnerType),
        definitionRow("Partner", program.partnerOrganization),
        definitionRow("Location", program.location),
        definitionRow("District/Province", program.districtProvince),
        definitionRow("Date", program.date)
      );
      appendLink(article, "contact.html", program.cta, "btn btn-outline");
      article.prepend(meta);
      article.insertBefore(details, article.lastElementChild);
      return article;
    });
    container.replaceChildren(...cards);
  });
}

function renderServices() {
  const services = getServices();
  const grid = document.querySelector(".service-grid");
  if (!services || !grid) return;

  const cards = services.map((service) => {
    const article = document.createElement("article");
    article.className = "service-card";
    appendText(article, "h3", service.title);
    appendText(article, "p", service.description);
    const meta = document.createElement("div");
    meta.className = "service-meta";
    appendText(meta, "strong", "For:");
    meta.append(` ${service.audience || ""}`);
    article.append(meta);
    appendLink(article, "contact.html", service.cta, "btn btn-outline");
    return article;
  });
  grid.replaceChildren(...cards);
}

function renderHomeContent() {
  if (!siteContent || !siteContent.home) return;
  const home = siteContent.home;
  const setText = (selector, value) => {
    const element = document.querySelector(selector);
    if (element && value) element.textContent = value;
  };

  setText("[data-i18n='home.badge']", home.badge);
  setText("[data-i18n='home.heroTitle']", home.heroTitle);
  setText("[data-i18n='home.heroSubtitle']", home.heroSubtitle);
  setText("[data-i18n='home.cta.programs']", home.primaryCta);
  setText("[data-i18n='home.cta.collab']", home.secondaryCta);
  setText("[data-i18n='home.cta.notices']", home.noticeCta);

  const impactStrip = document.querySelector(".impact-strip");
  if (impactStrip && Array.isArray(home.impactStats)) {
    impactStrip.replaceChildren(
      ...home.impactStats.map((stat) => {
        const item = document.createElement("div");
        appendText(item, "strong", stat.value);
        appendText(item, "span", stat.label);
        return item;
      })
    );
  }
}

function renderAboutContent() {
  if (!siteContent || !siteContent.about) return;
  const about = siteContent.about;
  const title = document.querySelector("[data-i18n='about.title']");
  const intro = document.querySelector("[data-i18n='about.intro']");
  if (title && about.title) title.textContent = about.title;
  if (intro && about.intro) intro.textContent = about.intro;

  const leadParagraph = document.querySelector(".about-lead-card p");
  if (leadParagraph && about.whoWeAre) leadParagraph.textContent = about.whoWeAre;

  const valueCards = document.querySelectorAll(".about-values-grid .info-card p");
  if (valueCards[0] && about.mission) valueCards[0].textContent = about.mission;
  if (valueCards[1] && about.vision) valueCards[1].textContent = about.vision;
}

function renderSiteContent() {
  if (!siteContent || !siteContent.site) return;
  const site = siteContent.site;

  document.querySelectorAll(".footer-brand").forEach((element) => {
    if (site.name) element.textContent = site.name;
  });
  document.querySelectorAll(".footer-tagline").forEach((element) => {
    if (site.tagline) element.textContent = site.tagline;
  });
  document.querySelectorAll("a[href^='mailto:']").forEach((link) => {
    if (site.email) {
      link.href = `mailto:${site.email}`;
      link.textContent = site.email;
    }
  });
  document.querySelectorAll("a[href^='tel:']").forEach((link) => {
    if (site.phone) {
      link.href = `tel:${site.phone.replace(/[^\d+]/g, "")}`;
      link.textContent = site.phone;
    }
  });
  document.querySelectorAll(".footer-contact li").forEach((item) => {
    const text = item.textContent || "";
    if (text.includes("@") && site.email) item.lastChild.textContent = ` ${site.email}`;
    if (text.includes("+977") && site.phone) item.lastChild.textContent = ` ${site.phone}`;
    if (text.includes("Kathmandu") && site.location) item.lastChild.textContent = ` ${site.location}`;
  });
  document.querySelectorAll("a[href^='https://wa.me/']").forEach((link) => {
    if (site.whatsappNumber) link.href = `https://wa.me/${site.whatsappNumber.replace(/[^\d]/g, "")}`;
  });
}

function renderTeam() {
  if (!siteContent || !Array.isArray(siteContent.team)) return;
  const grid = document.querySelector(".team-grid");
  if (!grid) return;

  const cards = siteContent.team.map((member) => {
    const article = document.createElement("article");
    article.className = "team-card";
    appendText(article, "h3", member.name, "team-name");
    appendText(article, "div", member.role, "team-role");
    appendText(article, "div", member.bio, "team-qual");
    if (member.status) appendText(article, "div", member.status, "team-status");
    return article;
  });
  grid.replaceChildren(...cards);
}

// ---------- CONTACT FORM ----------
function initContactForm() {
  const form = document.querySelector("#contact-form");
  const alertBox = document.querySelector("#contact-alert");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (alertBox) {
      alertBox.textContent =
        translations[currentLanguage]["contact.form.success"] || "Message received.";
      alertBox.classList.add("alert-success");
      alertBox.style.display = "block";
    }

    form.reset();
  });
}

// ---------- INIT ----------
document.addEventListener("DOMContentLoaded", async () => {
  initTheme();
  initLanguage();
  initNavbar();
  initWhatsAppFab();
  initContactForm();
  await loadSiteContent();
  renderHomeContent();
  renderAboutContent();
  renderSiteContent();
  renderNotices();
  initNoticeFilters();
  renderGallery();
  renderPrograms();
  renderServices();
  renderTeam();
});
