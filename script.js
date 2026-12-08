const STORAGE_KEY = "luminary_custom_photos_v1";
const FAVS_KEY = "luminary_favourites_v1";
const DELETED_DEFAULTS_KEY = "luminary_deleted_defaults_v1";

const DEFAULT_ITEMS = [
  {
    id: 1,
    title: "Alpine Dawn",
    category: "nature",
    description: "First light breaking over jagged granite peaks and mist-filled valleys.",
    src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=70",
    palette: ["#1e3a5f", "#e4b86a"]
  },
  {
    id: 2,
    title: "Brutalist Geometry",
    category: "architecture",
    description: "Angular concrete planes casting crisp midday shadows across a quiet courtyard.",
    src: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=400&q=70",
    palette: ["#2d313a", "#9aa4b2"]
  },
  {
    id: 3,
    title: "Rainy Neon Crossing",
    category: "urban",
    description: "Wet asphalt reflecting warm streetlamps and passing headlights after dusk.",
    src: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=400&q=70",
    palette: ["#16182b", "#f59e0b"]
  },
  {
    id: 4,
    title: "Silent Horizon",
    category: "minimal",
    description: "A lone pier fading into calm, pale water beneath an overcast sky.",
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=70",
    palette: ["#3b4d5e", "#cbd5e1"]
  },
  {
    id: 5,
    title: "Emerald Canopy",
    category: "nature",
    description: "Sunbeams filtering through ancient moss-covered evergreens in morning fog.",
    src: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=400&q=70",
    palette: ["#183024", "#6ee7b7"]
  },
  {
    id: 6,
    title: "Glass Atrium",
    category: "architecture",
    description: "Curved steel ribs and sky-lit glass framing a symmetrical modern atrium.",
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=70",
    palette: ["#1e293b", "#60a5fa"]
  },
  {
    id: 7,
    title: "Subway Symmetry",
    category: "urban",
    description: "Leading lines of tiled platform walls converging toward an approaching train.",
    src: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=400&q=70",
    palette: ["#1f2430", "#e4b86a"]
  },
  {
    id: 8,
    title: "Dune Curve",
    category: "minimal",
    description: "Wind-sculpted sand ridges divided sharply between warm light and deep shadow.",
    src: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=400&q=70",
    palette: ["#7c4a2d", "#f3c68f"]
  },
  {
    id: 9,
    title: "Coastal Cliffs",
    category: "nature",
    description: "Atlantic swells crashing against dark basalt sea stacks at golden hour.",
    src: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=400&q=70",
    palette: ["#152a38", "#38bdf8"]
  },
  {
    id: 10,
    title: "Spiral Staircase",
    category: "architecture",
    description: "An overhead view of a sweeping white helical staircase in soft daylight.",
    src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=400&q=70",
    palette: ["#27272a", "#e4e4e7"]
  },
  {
    id: 11,
    title: "Midnight Boulevard",
    category: "urban",
    description: "Long-exposure light trails weaving through downtown avenues at midnight.",
    src: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=400&q=70",
    palette: ["#171524", "#fb7185"]
  },
  {
    id: 12,
    title: "Monolith & Mist",
    category: "minimal",
    description: "Clean architectural lines emerging softly from low-lying morning haze.",
    src: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=80",
    thumb: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=400&q=70",
    palette: ["#262930", "#d4d4d8"]
  }
];

function loadJsonArray(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveJsonArray(key, items) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}

const state = {
  customItems: loadJsonArray(STORAGE_KEY),
  favouriteIds: new Set(loadJsonArray(FAVS_KEY).map(String)),
  deletedDefaultIds: new Set(loadJsonArray(DELETED_DEFAULTS_KEY).map(String)),
  allItems: [],
  category: "all",
  searchQuery: "",
  tone: "none",
  filteredItems: [],
  currentIndex: 0,
  lastFocusedElement: null,
  touchStartX: 0,
  pendingFiles: [],
  toastTimer: null
};

const galleryGrid = document.getElementById("galleryGrid");
const galleryCount = document.getElementById("galleryCount");
const emptyState = document.getElementById("emptyState");
const emptyStateText = document.getElementById("emptyStateText");
const categoryButtons = document.querySelectorAll(".filter-btn");
const toneButtons = document.querySelectorAll(".tone-btn");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const restoreGalleryBtn = document.getElementById("restoreGalleryBtn");
const toastEl = document.getElementById("toast");

const lightbox = document.getElementById("lightbox");
const lightboxBackdrop = document.getElementById("lightboxBackdrop");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxDesc = document.getElementById("lightboxDesc");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxThumbs = document.getElementById("lightboxThumbs");
const lightboxFavBtn = document.getElementById("lightboxFavBtn");
const lightboxShareBtn = document.getElementById("lightboxShareBtn");
const lightboxDeleteBtn = document.getElementById("lightboxDeleteBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// Upload modal elements
const openUploadBtn = document.getElementById("openUploadBtn");
const uploadModal = document.getElementById("uploadModal");
const uploadBackdrop = document.getElementById("uploadBackdrop");
const closeUploadBtn = document.getElementById("closeUploadBtn");
const cancelUploadBtn = document.getElementById("cancelUploadBtn");
const uploadForm = document.getElementById("uploadForm");
const dropZone = document.getElementById("dropZone");
const dropZonePrompt = document.getElementById("dropZonePrompt");
const uploadPreviews = document.getElementById("uploadPreviews");
const fileInput = document.getElementById("fileInput");
const photoTitle = document.getElementById("photoTitle");
const photoCategory = document.getElementById("photoCategory");
const photoDesc = document.getElementById("photoDesc");
const uploadError = document.getElementById("uploadError");
const submitUploadBtn = document.getElementById("submitUploadBtn");

// Contact form elements
const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  requestAnimationFrame(() => {
    toastEl.classList.add("is-visible");
  });

  if (state.toastTimer) {
    clearTimeout(state.toastTimer);
  }
  state.toastTimer = window.setTimeout(() => {
    toastEl.classList.remove("is-visible");
    window.setTimeout(() => {
      toastEl.hidden = true;
    }, 240);
  }, 2600);
}

function isFavourite(id) {
  return state.favouriteIds.has(String(id));
}

function syncAllItems() {
  const activeDefaults = DEFAULT_ITEMS.filter(
    (item) => !state.deletedDefaultIds.has(String(item.id))
  );
  state.allItems = [...state.customItems, ...activeDefaults];

  const query = state.searchQuery.trim().toLowerCase();
  state.filteredItems = state.allItems.filter((item) => {
    const matchesCategory =
      state.category === "all"
        ? true
        : state.category === "favourites"
          ? isFavourite(item.id)
          : item.category === state.category;

    if (!matchesCategory) return false;
    if (!query) return true;

    return (
      item.title.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query)
    );
  });

  restoreGalleryBtn.hidden = state.deletedDefaultIds.size === 0;
}

function createFallbackDataUri(item) {
  const [c1, c2] = item.palette || ["#1f2937", "#e4b86a"];
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${c1}" />
          <stop offset="100%" stop-color="${c2}" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#g)" />
      <circle cx="620" cy="140" r="90" fill="rgba(255,255,255,0.14)" />
      <path d="M0 440 Q220 330 430 420 T800 380 L800 600 L0 600 Z" fill="rgba(12,13,16,0.38)" />
      <text x="48" y="535" fill="rgba(255,255,255,0.88)" font-family="Georgia, serif" font-size="34">${item.title}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function attachFallback(img, item) {
  img.addEventListener(
    "error",
    () => {
      img.src = createFallbackDataUri(item);
    },
    { once: true }
  );
}

function updateCounts() {
  const counts = {
    all: state.allItems.length,
    favourites: 0
  };

  for (const item of state.allItems) {
    counts[item.category] = (counts[item.category] || 0) + 1;
    if (isFavourite(item.id)) {
      counts.favourites += 1;
    }
  }

  document.querySelectorAll("[data-count]").forEach((badge) => {
    const key = badge.dataset.count;
    badge.textContent = counts[key] ?? 0;
  });
}

function toggleFavourite(id) {
  const key = String(id);
  if (state.favouriteIds.has(key)) {
    state.favouriteIds.delete(key);
    showToast("Removed from Favourites");
  } else {
    state.favouriteIds.add(key);
    showToast("Saved to Favourites");
  }
  saveJsonArray(FAVS_KEY, Array.from(state.favouriteIds));
  syncAllItems();
  updateCounts();
  renderGallery();

  if (!lightbox.hidden) {
    if (state.filteredItems.length === 0) {
      closeLightbox();
    } else {
      renderLightboxThumbs();
      showLightboxItem(Math.min(state.currentIndex, state.filteredItems.length - 1));
    }
  }
}

function deleteItem(item) {
  const key = String(item.id);
  if (item.isCustom) {
    state.customItems = state.customItems.filter((entry) => String(entry.id) !== key);
    saveJsonArray(STORAGE_KEY, state.customItems);
  } else {
    state.deletedDefaultIds.add(key);
    saveJsonArray(DELETED_DEFAULTS_KEY, Array.from(state.deletedDefaultIds));
  }

  if (state.favouriteIds.has(key)) {
    state.favouriteIds.delete(key);
    saveJsonArray(FAVS_KEY, Array.from(state.favouriteIds));
  }

  syncAllItems();
  updateCounts();
  renderGallery();
  showToast(`Deleted "${item.title}"`);

  if (!lightbox.hidden) {
    if (state.filteredItems.length === 0) {
      closeLightbox();
    } else {
      renderLightboxThumbs();
      showLightboxItem(Math.min(state.currentIndex, state.filteredItems.length - 1));
    }
  }
}

async function shareItem(item) {
  const shareUrl = item.src.startsWith("http") ? item.src : window.location.href;
  const shareText = `${item.title} (${item.category}) — ${item.description}`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: `${item.title} | Luminary Gallery`,
        text: shareText,
        url: shareUrl
      });
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }

  const clipboardText = item.src.startsWith("http")
    ? `${item.title} — ${item.src}`
    : `${item.title} — ${window.location.href}`;

  try {
    await navigator.clipboard.writeText(clipboardText);
    showToast("Share link copied to clipboard!");
  } catch {
    const temp = document.createElement("textarea");
    temp.value = clipboardText;
    temp.setAttribute("readonly", "");
    temp.style.position = "absolute";
    temp.style.left = "-9999px";
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    showToast("Share link copied to clipboard!");
  }
}

function renderGallery() {
  galleryGrid.innerHTML = "";
  const items = state.filteredItems;

  galleryCount.textContent = `${items.length} ${items.length === 1 ? "Work" : "Works"}`;
  emptyState.hidden = items.length > 0;
  if (items.length === 0) {
    emptyStateText.textContent = state.searchQuery.trim()
      ? `No images match "${state.searchQuery.trim()}".`
      : state.category === "favourites"
        ? "No favourite images yet. Click the heart icon on any photo to save it."
        : "No images match the selected category.";
  }

  items.forEach((item, index) => {
    const favActive = isFavourite(item.id);
    const card = document.createElement("article");
    card.className = "gallery-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View ${item.title} (${item.category})`);
    card.style.animationDelay = `${Math.min(index * 45, 360)}ms`;

    const media = document.createElement("div");
    media.className = "card-media";

    const img = document.createElement("img");
    img.src = item.thumb;
    img.alt = item.title;
    img.loading = "lazy";
    img.className = "tone-target";
    attachFallback(img, item);

    const overlay = document.createElement("div");
    overlay.className = "card-overlay";
    overlay.innerHTML = `
      <div class="card-overlay-top">
        <span class="card-badge">${item.category}</span>
        <div class="card-top-actions">
          <button class="card-action-btn fav-btn ${favActive ? "is-fav" : ""}" type="button" aria-label="${favActive ? "Remove from favourites" : "Add to favourites"}" aria-pressed="${favActive}" title="Favourite">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
          <button class="card-action-btn share-btn" type="button" aria-label="Share ${item.title}" title="Share">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
          </button>
          <button class="card-action-btn danger delete-btn" type="button" aria-label="Delete ${item.title}" title="Delete">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6M14 11v6" />
            </svg>
          </button>
        </div>
      </div>
      <div class="card-overlay-bottom">
        <h3 class="card-title">${item.title}</h3>
        <p class="card-desc">${item.description}</p>
      </div>
    `;

    overlay.querySelector(".fav-btn").addEventListener("click", (event) => {
      event.stopPropagation();
      toggleFavourite(item.id);
    });

    overlay.querySelector(".share-btn").addEventListener("click", (event) => {
      event.stopPropagation();
      shareItem(item);
    });

    overlay.querySelector(".delete-btn").addEventListener("click", (event) => {
      event.stopPropagation();
      deleteItem(item);
    });

    media.appendChild(img);
    card.appendChild(media);
    card.appendChild(overlay);

    card.addEventListener("click", () => openLightbox(index));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(index);
      }
    });

    galleryGrid.appendChild(card);
  });
}

function setCategory(category) {
  state.category = category;
  syncAllItems();

  categoryButtons.forEach((btn) => {
    const isActive = btn.dataset.category === category;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  renderGallery();
}

function setTone(tone) {
  state.tone = tone;
  document.body.classList.remove("tone-noir", "tone-warm", "tone-vivid");
  if (tone !== "none") {
    document.body.classList.add(`tone-${tone}`);
  }

  toneButtons.forEach((btn) => {
    const isActive = btn.dataset.tone === tone;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function renderLightboxThumbs() {
  lightboxThumbs.innerHTML = "";
  state.filteredItems.forEach((item, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "thumb-btn";
    btn.setAttribute("aria-label", `Jump to ${item.title}`);
    if (index === state.currentIndex) {
      btn.classList.add("active");
    }

    const img = document.createElement("img");
    img.src = item.thumb;
    img.alt = "";
    img.className = "tone-target";
    attachFallback(img, item);

    btn.appendChild(img);
    btn.addEventListener("click", () => showLightboxItem(index));
    lightboxThumbs.appendChild(btn);
  });
}

function showLightboxItem(index) {
  const total = state.filteredItems.length;
  if (total === 0) return;

  state.currentIndex = ((index % total) + total) % total;
  const item = state.filteredItems[state.currentIndex];

  lightboxImg.className = "tone-target is-switching";
  lightboxImg.alt = item.title;
  attachFallback(lightboxImg, item);
  lightboxImg.src = item.src;

  requestAnimationFrame(() => {
    lightboxImg.classList.remove("is-switching");
  });

  lightboxCategory.textContent = item.category;
  lightboxTitle.textContent = item.title;
  lightboxDesc.textContent = item.description;
  lightboxCounter.textContent = `${state.currentIndex + 1} / ${total}`;

  const favActive = isFavourite(item.id);
  lightboxFavBtn.classList.toggle("is-fav", favActive);
  lightboxFavBtn.setAttribute("aria-pressed", String(favActive));

  const thumbButtons = lightboxThumbs.querySelectorAll(".thumb-btn");
  thumbButtons.forEach((btn, idx) => {
    const active = idx === state.currentIndex;
    btn.classList.toggle("active", active);
    if (active) {
      btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  });
}

function openLightbox(index) {
  state.lastFocusedElement = document.activeElement;
  state.currentIndex = index;

  renderLightboxThumbs();
  showLightboxItem(index);

  lightbox.hidden = false;
  document.body.classList.add("lightbox-open");

  requestAnimationFrame(() => {
    lightbox.classList.add("is-visible");
    lightboxClose.focus();
  });
}

function closeLightbox() {
  if (lightbox.hidden) return;
  lightbox.classList.remove("is-visible");
  document.body.classList.remove("lightbox-open");

  window.setTimeout(() => {
    lightbox.hidden = true;
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }, 240);
}

function showNext() {
  showLightboxItem(state.currentIndex + 1);
}

function showPrev() {
  showLightboxItem(state.currentIndex - 1);
}

/* Upload Modal Logic */
function formatFileTitle(filename) {
  return (
    filename
      .replace(/\.[^/.]+$/, "")
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (ch) => ch.toUpperCase())
      .trim() || "Untitled Photo"
  );
}

function compressImageFile(file, maxDimension = 1400, quality = 0.84) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        const outputType = file.type === "image/png" ? "image/png" : "image/jpeg";
        resolve(canvas.toDataURL(outputType, quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function resetUploadForm() {
  uploadForm.reset();
  state.pendingFiles = [];
  uploadPreviews.innerHTML = "";
  uploadPreviews.hidden = true;
  dropZonePrompt.hidden = false;
  uploadError.hidden = true;
  uploadError.textContent = "";
  submitUploadBtn.disabled = true;
}

function openUploadModal() {
  resetUploadForm();
  uploadModal.hidden = false;
  document.body.classList.add("lightbox-open");
  requestAnimationFrame(() => {
    uploadModal.classList.add("is-visible");
    dropZone.focus();
  });
}

function closeUploadModal() {
  if (uploadModal.hidden) return;
  uploadModal.classList.remove("is-visible");
  document.body.classList.remove("lightbox-open");
  window.setTimeout(() => {
    uploadModal.hidden = true;
    resetUploadForm();
  }, 220);
}

function handleSelectedFiles(fileList) {
  uploadError.hidden = true;
  const files = Array.from(fileList).filter((file) => file.type.startsWith("image/"));

  if (files.length === 0) {
    uploadError.textContent = "Please choose valid image files (JPG, PNG, WebP, or GIF).";
    uploadError.hidden = false;
    return;
  }

  state.pendingFiles = files;
  uploadPreviews.innerHTML = "";
  dropZonePrompt.hidden = true;
  uploadPreviews.hidden = false;
  submitUploadBtn.disabled = false;

  files.forEach((file) => {
    const item = document.createElement("div");
    item.className = "preview-item";
    const img = document.createElement("img");
    img.alt = file.name;
    img.src = URL.createObjectURL(file);
    img.onload = () => URL.revokeObjectURL(img.src);
    item.appendChild(img);
    uploadPreviews.appendChild(item);
  });

  if (files.length === 1 && !photoTitle.value.trim()) {
    photoTitle.value = formatFileTitle(files[0].name);
  }
}

/* Event Listeners */
searchInput.addEventListener("input", () => {
  state.searchQuery = searchInput.value;
  clearSearchBtn.hidden = state.searchQuery.length === 0;
  syncAllItems();
  renderGallery();
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  state.searchQuery = "";
  clearSearchBtn.hidden = true;
  syncAllItems();
  renderGallery();
  searchInput.focus();
});

restoreGalleryBtn.addEventListener("click", () => {
  state.deletedDefaultIds.clear();
  saveJsonArray(DELETED_DEFAULTS_KEY, []);
  syncAllItems();
  updateCounts();
  renderGallery();
  showToast("Default gallery images restored");
});

openUploadBtn.addEventListener("click", openUploadModal);
closeUploadBtn.addEventListener("click", closeUploadModal);
cancelUploadBtn.addEventListener("click", closeUploadModal);
uploadBackdrop.addEventListener("click", closeUploadModal);

dropZone.addEventListener("click", () => fileInput.click());
dropZone.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    fileInput.click();
  }
});

fileInput.addEventListener("change", (event) => {
  if (event.target.files.length > 0) {
    handleSelectedFiles(event.target.files);
  }
});

dropZone.addEventListener("dragover", (event) => {
  event.preventDefault();
  dropZone.classList.add("is-dragover");
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("is-dragover");
});

dropZone.addEventListener("drop", (event) => {
  event.preventDefault();
  dropZone.classList.remove("is-dragover");
  if (event.dataTransfer.files.length > 0) {
    handleSelectedFiles(event.dataTransfer.files);
  }
});

uploadForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (state.pendingFiles.length === 0) return;

  submitUploadBtn.disabled = true;
  submitUploadBtn.textContent = "Adding...";
  uploadError.hidden = true;

  try {
    const category = photoCategory.value;
    const customTitle = photoTitle.value.trim();
    const customDesc = photoDesc.value.trim();

    const newItems = [];
    for (let i = 0; i < state.pendingFiles.length; i += 1) {
      const file = state.pendingFiles[i];
      const dataUrl = await compressImageFile(file);
      const title =
        state.pendingFiles.length === 1 && customTitle
          ? customTitle
          : formatFileTitle(file.name);

      newItems.push({
        id: `custom-${Date.now()}-${i}`,
        title,
        category,
        description: customDesc || "Uploaded from your personal collection.",
        src: dataUrl,
        thumb: dataUrl,
        isCustom: true
      });
    }

    const updatedCustom = [...newItems, ...state.customItems];
    const saved = saveJsonArray(STORAGE_KEY, updatedCustom);
    state.customItems = updatedCustom;

    if (!saved) {
      uploadError.textContent =
        "Added to current session, but browser storage is full so it won't persist after refresh.";
      uploadError.hidden = false;
    }

    if (state.category !== "all" && state.category !== category) {
      setCategory("all");
    } else {
      syncAllItems();
      renderGallery();
    }
    updateCounts();
    showToast(`Added ${newItems.length} ${newItems.length === 1 ? "photo" : "photos"} to gallery`);

    if (saved) {
      closeUploadModal();
    }
  } catch (err) {
    uploadError.textContent = err.message || "Failed to process selected image.";
    uploadError.hidden = false;
  } finally {
    submitUploadBtn.disabled = false;
    submitUploadBtn.textContent = "Add to Gallery";
  }
});

lightboxFavBtn.addEventListener("click", () => {
  const item = state.filteredItems[state.currentIndex];
  if (item) toggleFavourite(item.id);
});

lightboxShareBtn.addEventListener("click", () => {
  const item = state.filteredItems[state.currentIndex];
  if (item) shareItem(item);
});

lightboxDeleteBtn.addEventListener("click", () => {
  const item = state.filteredItems[state.currentIndex];
  if (item) deleteItem(item);
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("contactName").value.trim();
  contactForm.reset();
  contactStatus.textContent = `Thanks, ${name || "friend"}! Your message has been received.`;
  showToast("Message sent successfully!");
});

categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => setCategory(btn.dataset.category));
});

toneButtons.forEach((btn) => {
  btn.addEventListener("click", () => setTone(btn.dataset.tone));
});

prevBtn.addEventListener("click", showPrev);
nextBtn.addEventListener("click", showNext);
lightboxClose.addEventListener("click", closeLightbox);
lightboxBackdrop.addEventListener("click", closeLightbox);

document.addEventListener("keydown", (event) => {
  if (!uploadModal.hidden && event.key === "Escape") {
    closeUploadModal();
    return;
  }

  if (lightbox.hidden) return;

  if (event.key === "Escape") {
    closeLightbox();
  } else if (event.key === "ArrowRight") {
    showNext();
  } else if (event.key === "ArrowLeft") {
    showPrev();
  }
});

lightboxImg.addEventListener(
  "touchstart",
  (event) => {
    state.touchStartX = event.changedTouches[0].screenX;
  },
  { passive: true }
);

lightboxImg.addEventListener(
  "touchend",
  (event) => {
    const deltaX = event.changedTouches[0].screenX - state.touchStartX;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) {
        showNext();
      } else {
        showPrev();
      }
    }
  },
  { passive: true }
);

syncAllItems();
updateCounts();
renderGallery();
