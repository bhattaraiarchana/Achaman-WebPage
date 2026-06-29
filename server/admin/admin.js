const loginPanel = document.querySelector("#login-panel");
const setupPanel = document.querySelector("#setup-panel");
const editorPanel = document.querySelector("#editor-panel");
const loginForm = document.querySelector("#login-form");
const logoutBtn = document.querySelector("#logout-btn");
const editorRoot = document.querySelector("#editor-root");
const sectionTitle = document.querySelector("#section-title");
const sectionHelp = document.querySelector("#section-help");
const saveBtn = document.querySelector("#save-btn");
const toast = document.querySelector("#toast");

let content = null;
let currentSection = "home";

const collectionFields = {
  services: ["title", "description", "audience", "cta"],
  notices: ["title", "category", "date", "priority", "message", "targetPage", "cta"],
  programs: ["status", "title", "category", "partnerType", "partnerOrganization", "location", "districtProvince", "date", "summary", "cta"],
  gallery: ["title", "caption", "category", "location", "date", "relatedProgram"],
  team: ["name", "role", "bio", "status"]
};

const objectFields = {
  home: [
    ["badge", "Badge"],
    ["heroTitle", "Hero title"],
    ["heroSubtitle", "Hero subtitle"],
    ["primaryCta", "Primary CTA"],
    ["secondaryCta", "Secondary CTA"],
    ["noticeCta", "Notice CTA"]
  ],
  about: [
    ["title", "Page title"],
    ["intro", "Intro"],
    ["whoWeAre", "Who we are"],
    ["mission", "Mission"],
    ["vision", "Vision"]
  ],
  site: [
    ["name", "Organization name"],
    ["tagline", "Tagline"],
    ["email", "Email"],
    ["phone", "Phone"],
    ["location", "Location"],
    ["whatsappNumber", "WhatsApp number"]
  ]
};

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  setTimeout(() => {
    toast.hidden = true;
  }, 3000);
}

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || "Request failed.");
  }
  return payload;
}

function fieldInput(label, value, onInput, wide = false) {
  const wrapper = document.createElement("label");
  if (wide) wrapper.className = "wide";
  wrapper.append(label);

  const control = String(value || "").length > 90 ? document.createElement("textarea") : document.createElement("input");
  control.value = value || "";
  control.addEventListener("input", () => onInput(control.value));
  wrapper.append(control);
  return wrapper;
}

function renderObjectEditor(section) {
  const fields = objectFields[section] || [];
  const data = content[section] || {};
  const grid = document.createElement("div");
  grid.className = "field-grid";

  fields.forEach(([key, label]) => {
    grid.append(
      fieldInput(
        label,
        data[key],
        (value) => {
          content[section][key] = value;
        },
        key.toLowerCase().includes("title") || key.toLowerCase().includes("intro") || key.toLowerCase().includes("subtitle") || key === "whoWeAre" || key === "mission" || key === "vision"
      )
    );
  });

  if (section === "home") {
    const stats = document.createElement("div");
    stats.className = "collection-list wide";
    const heading = document.createElement("h3");
    heading.textContent = "Impact stats";
    stats.append(heading);
    content.home.impactStats = Array.isArray(content.home.impactStats) ? content.home.impactStats : [];
    content.home.impactStats.forEach((stat, index) => {
      const item = document.createElement("div");
      item.className = "field-grid collection-item";
      item.append(
        fieldInput("Value", stat.value, (value) => {
          content.home.impactStats[index].value = value;
        }),
        fieldInput("Label", stat.label, (value) => {
          content.home.impactStats[index].label = value;
        })
      );
      stats.append(item);
    });
    grid.append(stats);
  }

  editorRoot.replaceChildren(grid);
}

function emptyItem(section) {
  return Object.fromEntries((collectionFields[section] || []).map((field) => [field, ""]));
}

function renderCollectionEditor(section) {
  content[section] = Array.isArray(content[section]) ? content[section] : [];
  const root = document.createElement("div");
  root.className = "collection-list";

  const addButton = document.createElement("button");
  addButton.className = "add-btn";
  addButton.type = "button";
  addButton.textContent = `Add ${section.slice(0, -1)}`;
  addButton.addEventListener("click", () => {
    content[section].push(emptyItem(section));
    renderCollectionEditor(section);
  });
  root.append(addButton);

  content[section].forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "collection-item";
    const grid = document.createElement("div");
    grid.className = "field-grid";

    collectionFields[section].forEach((field) => {
      grid.append(
        fieldInput(
          field.replace(/([A-Z])/g, " $1").replace(/^./, (char) => char.toUpperCase()),
          item[field],
          (value) => {
            content[section][index][field] = value;
          },
          ["description", "message", "summary", "caption", "bio"].includes(field)
        )
      );
    });

    const actions = document.createElement("div");
    actions.className = "item-actions wide";
    const remove = document.createElement("button");
    remove.className = "danger-btn";
    remove.type = "button";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      content[section].splice(index, 1);
      renderCollectionEditor(section);
    });
    actions.append(remove);
    grid.append(actions);
    card.append(grid);
    root.append(card);
  });

  editorRoot.replaceChildren(root);
}

function renderEditor() {
  sectionTitle.textContent = currentSection.replace(/^./, (char) => char.toUpperCase());
  sectionHelp.textContent =
    collectionFields[currentSection] ? "Add, edit, or remove public items." : "Update public text fields.";

  if (collectionFields[currentSection]) {
    renderCollectionEditor(currentSection);
  } else {
    content[currentSection] = content[currentSection] || {};
    renderObjectEditor(currentSection);
  }
}

async function loadContent() {
  content = await requestJson("/api/content");
  renderEditor();
}

async function boot() {
  const session = await requestJson("/api/admin/session");
  setupPanel.hidden = session.configured;
  loginPanel.hidden = !session.configured || session.authenticated;
  editorPanel.hidden = !session.authenticated;
  logoutBtn.hidden = !session.authenticated;
  if (session.authenticated) {
    await loadContent();
  }
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = new FormData(loginForm);
  try {
    await requestJson("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({
        username: form.get("username"),
        password: form.get("password")
      })
    });
    loginForm.reset();
    showToast("Logged in.");
    await boot();
  } catch (error) {
    showToast(error.message);
  }
});

logoutBtn.addEventListener("click", async () => {
  await requestJson("/api/admin/logout", { method: "POST", body: "{}" });
  content = null;
  await boot();
});

document.querySelectorAll("[data-section]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-section]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    currentSection = button.getAttribute("data-section");
    renderEditor();
  });
});

saveBtn.addEventListener("click", async () => {
  try {
    const result = await requestJson("/api/admin/content", {
      method: "PUT",
      body: JSON.stringify({ content })
    });
    content = result.content;
    showToast("Content saved.");
  } catch (error) {
    showToast(error.message);
  }
});

boot().catch((error) => {
  showToast(error.message);
});
