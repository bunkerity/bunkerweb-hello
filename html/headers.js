const panel = document.getElementById("headers-panel");
const toggle = document.getElementById("toggle-headers");

let visible = false;
const MAX_PANEL_HEIGHT = 360;
let requestId = 0;

const openPanel = () => {
  panel.hidden = false;
  panel.classList.remove("is-open");
  panel.style.maxHeight = "0px";
  panel.style.opacity = "0";
  panel.getBoundingClientRect();

  const height = Math.min(panel.scrollHeight || 200, MAX_PANEL_HEIGHT);
  panel.style.maxHeight = `${height}px`;
  panel.style.opacity = "1";

  const onEnd = (event) => {
    if (event.propertyName !== "max-height") {
      return;
    }
    panel.classList.add("is-open");
    panel.style.maxHeight = "";
    panel.removeEventListener("transitionend", onEnd);
  };
  panel.addEventListener("transitionend", onEnd);
};

const closePanel = () => {
  const height = Math.min(panel.scrollHeight, MAX_PANEL_HEIGHT);
  panel.style.maxHeight = `${height}px`;
  panel.style.opacity = "1";
  panel.getBoundingClientRect();
  panel.classList.remove("is-open");
  panel.style.maxHeight = "0px";
  panel.style.opacity = "0";

  const onEnd = (event) => {
    if (event.propertyName !== "max-height") {
      return;
    }
    panel.hidden = true;
    panel.style.maxHeight = "";
    panel.removeEventListener("transitionend", onEnd);
  };
  panel.addEventListener("transitionend", onEnd);
};

const showLoading = () => {
  panel.hidden = false;
  panel.textContent = "Loading...";
  panel.classList.remove("is-open");
  panel.style.maxHeight = "0px";
  panel.style.opacity = "0";
};

const setVisible = (next) => {
  visible = next;
  toggle.setAttribute("aria-expanded", String(visible));
  toggle.textContent = visible ? "Hide all headers" : "Show all headers";
  if (!visible) {
    requestId += 1;
    closePanel();
    return;
  }

  if (panel.dataset.loaded === "true") {
    openPanel();
    return;
  }

  const current = ++requestId;
  showLoading();
  toggle.textContent = "Loading headers...";
  loadHeaders()
    .then(() => {
      if (!visible || current !== requestId) {
        return;
      }
      panel.dataset.loaded = "true";
      toggle.textContent = "Hide all headers";
      openPanel();
    })
    .catch(() => {
      if (!visible || current !== requestId) {
        return;
      }
      toggle.textContent = "Hide all headers";
      openPanel();
    });
};

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const sanitizeText = (value) => {
  if (typeof DOMPurify !== "undefined" && DOMPurify.sanitize) {
    return DOMPurify.sanitize(String(value), {
      ALLOWED_TAGS: [],
      ALLOWED_ATTR: [],
    });
  }
  return escapeHtml(value);
};

const render = (data) => {
  if (!data || typeof data !== "object" || !data.headers) {
    panel.textContent = "No headers found.";
    return;
  }

  const entries = Object.entries(data.headers).sort(([a], [b]) =>
    a.localeCompare(b),
  );

  if (entries.length === 0) {
    panel.textContent = "No headers found.";
    return;
  }

  panel.innerHTML = entries
    .map(
      ([key, value]) =>
        `<div class="header-row"><span class="header-key">${sanitizeText(
          key,
        )}</span><span class="header-value">${sanitizeText(value)}</span></div>`,
    )
    .join("");
};

const loadHeaders = async () => {
  try {
    const response = await fetch("/headers", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`status ${response.status}`);
    }
    const data = await response.json();
    render(data);
  } catch (err) {
    panel.textContent = `Unable to load headers (${err.message}).`;
    throw err;
  }
};

toggle.addEventListener("click", () => {
  setVisible(!visible);
});

toggle.setAttribute("aria-expanded", "false");
panel.hidden = true;
