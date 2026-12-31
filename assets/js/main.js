// assets/js/main.js

// ---------- CONFIG (public contact links only) ----------
const WHATSAPP_NUMBER = "9779848023682";
const CONTACT_EMAIL = "arcbhattarai11@gmail.com";
// TODO: add the official Facebook page URL only after it is verified; do not show broken public social links.
const THEME_STORAGE_KEY = "achamanTheme";
const LANGUAGE_STORAGE_KEY = "achamanLanguage";
let currentLanguage = "en";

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
    title: "Academic workshop notice",
    category: "Workshop",
    date: "2026-07-12",
    priority: "Normal",
    message: "Placeholder update for future workshops and academic programs.",
    targetPage: "programs.html",
    cta: "View workshop"
  }
];

// The images below are free demo photos (see assets/img/demo/CREDITS.md).
// Replace them with real, approved Achaman photos.
const GALLERY_ITEMS = [
  { title: "Teacher training session", caption: "Placeholder for classroom-focused professional development.", category: "Teacher Training", location: "Kathmandu", date: "2026", relatedProgram: "Teacher Training", image: "assets/img/demo/training.jpg", imageAlt: "A presenter speaking to a seated group in a classroom" },
  { title: "Municipality education program", caption: "Placeholder for local government collaboration activities.", category: "Municipality Programs", location: "Bagmati Province", date: "2026", relatedProgram: "Capacity Building", image: "assets/img/demo/city.jpg", imageAlt: "A view over the rooftops of Kathmandu" },
  { title: "NGO/INGO collaboration", caption: "Placeholder for partner-led education-development work.", category: "NGO/INGO Collaboration", location: "Nepal", date: "2026", relatedProgram: "Program Design", image: "assets/img/demo/viewpoint.jpg", imageAlt: "Three people sitting together, looking towards snowy mountains" },
  { title: "Research activity", caption: "Placeholder for field research and documentation moments.", category: "Research Activities", location: "Field site", date: "2026", relatedProgram: "Research Support", image: "assets/img/demo/notebook.jpg", imageAlt: "An open notebook filled with handwritten notes" },
  { title: "Academic workshop", caption: "Placeholder for workshops and academic support programs.", category: "Workshops", location: "Kathmandu", date: "2026", relatedProgram: "Workshop", image: "assets/img/demo/workshop.jpg", imageAlt: "A workshop group listening to a presenter beside a flip chart" },
  { title: "Education event", caption: "Placeholder for public events and stakeholder gatherings.", category: "Events", location: "Nepal", date: "2026", relatedProgram: "Collaboration", image: "assets/img/demo/assembly.jpg", imageAlt: "Students gathered on a school playground below wooded hills" }
];

const PROGRAMS = [
  { status: "upcoming", title: "Teacher professional development series", category: "Teacher Training", partnerType: "Municipality / School", partnerOrganization: "To be announced", location: "Kathmandu", districtProvince: "Bagmati Province", date: "Upcoming", summary: "Placeholder for a practical teacher capacity-building program.", cta: "Request collaboration", image: "assets/img/demo/training.jpg", imageAlt: "A presenter speaking to a seated group in a classroom" },
  { status: "upcoming", title: "Proposal writing clinic", category: "Proposal Writing", partnerType: "NGO / INGO", partnerOrganization: "Open for partners", location: "Online / Kathmandu", districtProvince: "Nepal", date: "Upcoming", summary: "Placeholder support program for concept notes, proposals and documentation.", cta: "Discuss proposal", image: "assets/img/demo/laptop.jpg", imageAlt: "A person working with a laptop and a notebook" },
  { status: "ongoing", title: "Research and documentation support", category: "Research", partnerType: "Education stakeholder", partnerOrganization: "Partner-led", location: "Field-based", districtProvince: "Nepal", date: "Ongoing", summary: "Placeholder for research design, field documentation and reporting support.", cta: "Learn more", image: "assets/img/demo/notes.jpg", imageAlt: "Handwritten notes and a highlighter on a desk" },
  { status: "ongoing", title: "Academic workshop series", category: "Workshop", partnerType: "School / Teacher group", partnerOrganization: "To be updated", location: "Kathmandu", districtProvince: "Bagmati Province", date: "Ongoing", summary: "Placeholder for workshops and academic-support sessions.", cta: "View workshop", image: "assets/img/demo/workshop.jpg", imageAlt: "A workshop group listening to a presenter beside a flip chart" },
  { status: "completed", title: "Sample capacity-building program", category: "Teacher Training", partnerType: "Local government", partnerOrganization: "Sample partner", location: "Nepal", districtProvince: "To be updated", date: "Completed", summary: "Placeholder for completed training and reporting records.", cta: "View summary", image: "assets/img/demo/conference.jpg", imageAlt: "A speaker presenting to a group in a lecture room" }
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
    window.open(url, "_blank");
  });
}


function noticeCard(notice) {
  return `<article class="notice-card" data-category="${notice.category}"><div class="notice-card-meta"><span>${notice.category}</span><span>${notice.date}</span></div><h3>${notice.title}</h3><p>${notice.message}</p><div class="notice-card-footer"><strong>${notice.priority}</strong><a href="${notice.targetPage}">${notice.cta}</a></div></article>`;
}

function renderNotices(filter = "All") {
  const list = document.querySelector("[data-notice-list]");
  if (list) {
    const notices = PUBLIC_NOTICES.filter((notice) => filter === "All" || notice.category === filter || notice.priority === filter);
    list.innerHTML = notices.map(noticeCard).join("");
  }

  const latest = document.querySelector("[data-latest-notices]");
  if (latest) {
    latest.innerHTML = PUBLIC_NOTICES.slice(0, 3).map(noticeCard).join("");
  }

  const important = document.querySelector("[data-important-notice]");
  if (important) {
    const notice = PUBLIC_NOTICES.find((item) => item.priority === "Urgent") || PUBLIC_NOTICES[0];
    important.innerHTML = `<strong>${notice.priority}: ${notice.title}</strong><p>${notice.message}</p><a href="${notice.targetPage}" class="btn btn-outline">${notice.cta}</a>`;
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

function cardPhoto(item) {
  return `<div class="photo"><img src="${item.image}" alt="${item.imageAlt}" loading="lazy" /></div>`;
}

function galleryCard(item) {
  return `<article class="gallery-card">${cardPhoto(item)}<div class="gallery-card-body"><span>${item.category}</span><h3>${item.title}</h3><p>${item.caption}</p><dl><div><dt>Location</dt><dd>${item.location}</dd></div><div><dt>Date</dt><dd>${item.date}</dd></div><div><dt>Program</dt><dd>${item.relatedProgram}</dd></div></dl></div></article>`;
}

function renderGallery() {
  const gallery = document.querySelector("[data-gallery-list]");
  if (gallery) {
    gallery.innerHTML = GALLERY_ITEMS.map(galleryCard).join("");
  }

  const preview = document.querySelector("[data-gallery-preview]");
  if (preview) {
    preview.innerHTML = GALLERY_ITEMS.slice(0, 6).map(galleryCard).join("");
  }
}

function renderPrograms() {
  document.querySelectorAll("[data-program-list]").forEach((container) => {
    const status = container.getAttribute("data-program-list");
    container.innerHTML = PROGRAMS.filter((program) => program.status === status).map((program) => `<article class="program-card">${cardPhoto(program)}<div class="program-card-body"><div class="program-card-meta"><span>${program.category}</span><span>${program.status}</span></div><h3>${program.title}</h3><p>${program.summary}</p><dl><div><dt>Partner type</dt><dd>${program.partnerType}</dd></div><div><dt>Partner</dt><dd>${program.partnerOrganization}</dd></div><div><dt>Location</dt><dd>${program.location}</dd></div><div><dt>District/Province</dt><dd>${program.districtProvince}</dd></div><div><dt>Date</dt><dd>${program.date}</dd></div></dl><a class="btn btn-outline" href="contact.html">${program.cta}</a></div></article>`).join("");
  });
}

// ---------- CONTACT FORM ----------
// The site has no server, so the form hands the message to WhatsApp (or email)
// and the visitor presses send there. Do not show "message received" here:
// this page cannot know whether the message was actually sent.
const INQUIRY_LABELS = {
  general: "General Inquiry",
  research: "Research & Consultancy",
  training: "Teacher Training / Program Collaboration"
};

function buildContactMessage(form) {
  const data = new FormData(form);
  const value = (name) => String(data.get(name) || "").trim();
  const phone = value("phone");

  return [
    "New inquiry from the Achaman website",
    "",
    `Name: ${value("name")}`,
    `Email: ${value("email")}`,
    ...(phone ? [`Phone: ${phone}`] : []),
    `Type: ${INQUIRY_LABELS[value("type")] || value("type")}`,
    `Subject: ${value("subject")}`,
    "",
    value("message")
  ].join("\n");
}

function contactAlertPart(tag, key, href) {
  const el = document.createElement(tag);
  el.setAttribute("data-i18n", key); // keeps the text in sync with the language switch
  el.textContent = translations[currentLanguage][key];
  if (href) el.href = href;
  return el;
}

function initContactForm() {
  const form = document.querySelector("#contact-form");
  const alertBox = document.querySelector("#contact-alert");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const text = buildContactMessage(form);
    const subject = String(new FormData(form).get("subject") || "").trim();
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    const mailUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text.replace(/\n/g, "\r\n"))}`;

    // The form is not cleared, so nothing is lost if WhatsApp does not open.
    if (alertBox) {
      const whatsappLink = contactAlertPart("a", "contact.form.openWhatsapp", whatsappUrl);
      whatsappLink.target = "_blank";
      whatsappLink.rel = "noopener";

      alertBox.replaceChildren(
        contactAlertPart("span", "contact.form.next"),
        " ",
        whatsappLink,
        " · ",
        contactAlertPart("a", "contact.form.sendEmail", mailUrl)
      );
      alertBox.classList.add("alert", "alert-success");
      alertBox.style.display = "block";
      alertBox.scrollIntoView({ block: "center" });
    }

    window.open(whatsappUrl, "_blank", "noopener");
  });
}

// ---------- INIT ----------
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initLanguage();
  initNavbar();
  initWhatsAppFab();
  initContactForm();
  renderNotices();
  initNoticeFilters();
  renderGallery();
  renderPrograms();
});
