/*
 * FLWER TILE - J Studio
 * Created by Wijaya Kusuma (c) 2026. MIT License.
 */
(() => {
 
  const RECIPES = [
    {
      id: "azure", name: "Azure", base: "#144c9b", gloss: 1,
      motif: { type: "flower", color: "#eff6fd", size: 0.72, rotate: 0, points: 8, count: 12, depth: 0.5 },
      corner: { type: "quarter", color: "#51a1d5", size: 0.15 },
      frame: { type: "none", color: "#eff6fd", size: 0.38, width: 0.02 },
      center: { type: "eye", color: "#eff6fd", size: 0.085 },
      pattern: { type: "none", color: "#000000", opacity: 0.25 },
    },
    {
      id: "amber", name: "Amber", base: "#f7c243", gloss: 1,
      motif: { type: "diamond", color: "#dd4115", size: 0.74, rotate: 0, points: 8, count: 12, depth: 0.44 },
      corner: { type: "triangle", color: "#dd4115", size: 0.15 },
      frame: { type: "none", color: "#dd4115", size: 0.38, width: 0.02 },
      center: { type: "dot", color: "#dd4115", size: 0.07 },
      pattern: { type: "none", color: "#000000", opacity: 0.25 },
    },
    {
      id: "crimson", name: "Crimson", base: "#be241f", gloss: 1,
      motif: { type: "sunburst", color: "#f7cc91", size: 0.72, rotate: 0, points: 8, count: 12, depth: 0.37 },
      corner: { type: "none", color: "#f7cc91", size: 0.15 },
      frame: { type: "ring", color: "#f7cc91", size: 0.395, width: 0.02 },
      center: { type: "dot", color: "#f7cc91", size: 0.065 },
      pattern: { type: "none", color: "#000000", opacity: 0.25 },
    },
    {
      id: "onyx", name: "Onyx", base: "#182029", gloss: 1,
      motif: { type: "star", color: "#25c2c2", size: 0.76, rotate: 0, points: 8, count: 12, depth: 0.76 },
      corner: { type: "dot", color: "#25c2c2", size: 0.1 },
      frame: { type: "none", color: "#25c2c2", size: 0.38, width: 0.02 },
      center: { type: "ring", color: "#182029", size: 0.12 },
      pattern: { type: "none", color: "#000000", opacity: 0.25 },
    },
    {
      id: "ice", name: "Ice", base: "#ceeff1", gloss: 1,
      motif: { type: "star", color: "#113d70", size: 0.8, rotate: 0, points: 4, count: 12, depth: 0.31 },
      corner: { type: "none", color: "#113d70", size: 0.15 },
      frame: { type: "none", color: "#113d70", size: 0.38, width: 0.02 },
      center: { type: "dot", color: "#ceeff1", size: 0.06 },
      pattern: { type: "lattice", color: "#113d70", opacity: 0.25 },
    },
    {
      id: "jade", name: "Jade", base: "#1d6b52", gloss: 1,
      motif: { type: "quatrefoil", color: "#f3e6c4", size: 0.66, rotate: 0, points: 8, count: 12, depth: 0.5 },
      corner: { type: "triangle", color: "#d9a441", size: 0.13 },
      frame: { type: "none", color: "#d9a441", size: 0.38, width: 0.02 },
      center: { type: "eye", color: "#d9a441", size: 0.1 },
      pattern: { type: "none", color: "#000000", opacity: 0.25 },
    },
    {
      id: "saffron", name: "Saffron", base: "#e07a1f", gloss: 1,
      motif: { type: "star", color: "#2a1a5e", size: 0.7, rotate: 0, points: 6, count: 12, depth: 0.58 },
      corner: { type: "dot", color: "#2a1a5e", size: 0.1 },
      frame: { type: "ring", color: "#2a1a5e", size: 0.43, width: 0.02 },
      center: { type: "dot", color: "#e07a1f", size: 0.07 },
      pattern: { type: "none", color: "#000000", opacity: 0.25 },
    },
    {
      id: "slate", name: "Slate", base: "#3d4a5c", gloss: 1,
      // an eight-point star with a 0.92 inner radius is a regular octagon
      motif: { type: "star", color: "#ece5d6", size: 0.68, rotate: 22.5, points: 8, count: 12, depth: 0.92 },
      corner: { type: "quarter", color: "#c9a45c", size: 0.14 },
      frame: { type: "none", color: "#c9a45c", size: 0.38, width: 0.02 },
      center: { type: "ring", color: "#3d4a5c", size: 0.15 },
      pattern: { type: "lattice", color: "#ece5d6", opacity: 0.2 },
    },
  ];

  const STORE_KEY = "Flower-tile-creator";
  const WALL = { cols: 8, rows: 3 };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const hero = $(".tile--hero");
  const wall = $(".wall");
  const form = $(".controls");
  const nameInput = $(".name");
  const badge = $(".badge");
  const shelves = { recipe: $('[data-shelf="recipe"]'), custom: $('[data-shelf="custom"]') };
  const dialog = $(".markup-dialog");

  let custom = load();
  let selection = { kind: "recipe", id: RECIPES[0].id };
  let draft = structuredClone(RECIPES[0]);

  // ---------- Applying a tile to an element ----------

  // Star outline for any number of points: alternating outer / inner radius
  function starPolygon(points, depth) {
    const coords = [];
    for (let k = 0; k < points * 2; k++) {
      const angle = (-90 + (k * 180) / points) * (Math.PI / 180);
      const r = k % 2 ? 50 * depth : 50;
      coords.push(`${(50 + r * Math.cos(angle)).toFixed(1)}% ${(50 + r * Math.sin(angle)).toFixed(1)}%`);
    }
    return `polygon(${coords.join(", ")})`;
  }

  function tileVars(t) {
    const vars = {
      "--base": t.base,
      "--gloss": t.gloss,
      "--motif-color": t.motif.color,
      "--motif-size": t.motif.size,
      "--motif-rotate": `${t.motif.rotate}deg`,
      "--depth": t.motif.depth,
      "--count": t.motif.count,
      "--corner-color": t.corner.color,
      "--corner-size": t.corner.size,
      "--frame-color": t.frame.color,
      "--frame-size": t.frame.size,
      "--frame-width": t.frame.width,
      "--center-color": t.center.color,
      "--center-size": t.center.size,
      "--pattern-color": t.pattern.color,
      "--pattern-opacity": t.pattern.opacity,
    };
    if (t.motif.type === "star") vars["--star"] = starPolygon(t.motif.points, t.motif.depth);
    return vars;
  }

  const tileData = (t) => ({
    motif: t.motif.type,
    corner: t.corner.type,
    frame: t.frame.type,
    center: t.center.type,
    pattern: t.pattern.type,
  });

  function apply(el, t) {
    Object.assign(el.dataset, tileData(t));
    for (const [key, value] of Object.entries(tileVars(t))) el.style.setProperty(key, value);
    if (t.motif.type !== "star") el.style.removeProperty("--star");
  }

  function markup(t) {
    const data = Object.entries(tileData(t)).map(([k, v]) => `data-${k}="${v}"`).join(" ");
    const style = Object.entries(tileVars(t)).map(([k, v]) => `${k}: ${v};`).join(" ");
    return `<span class="tile" ${data}\n  style="${style}"></span>`;
  }

  // ---------- Library ----------

  function load() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function persist() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(custom));
    } catch {
      // storage unavailable (e.g. sandboxed iframe): tiles live for this session only
    }
  }

  const source = () =>
    selection.kind === "recipe"
      ? RECIPES.find((r) => r.id === selection.id)
      : custom.find((c) => c.id === selection.id);

  function renderShelf(kind, tiles) {
    shelves[kind].replaceChildren(...tiles.map((t) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "swatch";
      button.dataset.kind = kind;
      button.dataset.id = t.id;
      const current = selection.kind === kind && selection.id === t.id;
      button.setAttribute("aria-current", current);

      const tile = document.createElement("span");
      tile.className = "tile";
      // the selected swatch shows the live draft
      apply(tile, current ? draft : t);

      const label = document.createElement("span");
      label.textContent = current ? draft.name : t.name;
      button.append(tile, label);
      return button;
    }));
  }

  function renderLibrary() {
    renderShelf("recipe", RECIPES);
    renderShelf("custom", custom);
  }

  // ---------- Preview ----------

  function buildWall() {
    wall.style.setProperty("--n", WALL.cols);
    wall.replaceChildren(...Array.from({ length: WALL.cols * WALL.rows }, (_, i) => {
      const tile = document.createElement("span");
      tile.className = "tile";
      const r = Math.floor(i / WALL.cols);
      const c = i % WALL.cols;
      tile.style.setProperty("--q", (r + c) % 4);
      tile.style.setProperty("--v", (Math.random() * 2 - 1).toFixed(2));
      return tile;
    }));
  }

  function renderPreview() {
    apply(hero, draft);
    for (const tile of wall.children) apply(tile, draft);

    const original = source();
    const modified = selection.kind === "recipe" && JSON.stringify(draft) !== JSON.stringify(original);
    badge.hidden = !modified;
    $('[data-action="delete"]').hidden = selection.kind !== "custom";
    $('[data-action="reset"]').hidden = selection.kind !== "recipe";
    if (document.activeElement !== nameInput) nameInput.value = draft.name;
  }

  // The hero tile catches the light where the pointer is
  hero.parentElement.addEventListener("pointermove", (e) => {
    const rect = hero.getBoundingClientRect();
    hero.style.setProperty("--lx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    hero.style.setProperty("--ly", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  });

  // ---------- Controls ----------

  const getPath = (obj, path) => path.split(".").reduce((o, k) => o[k], obj);
  function setPath(obj, path, value) {
    const keys = path.split(".");
    const last = keys.pop();
    keys.reduce((o, k) => o[k], obj)[last] = value;
  }

  function fillControls() {
    for (const input of form.elements) {
      if (input.name) input.value = getPath(draft, input.name);
    }
    syncValues();
  }

  // UI only: a live read-out next to every slider (plus a colour hex read-out)
  function syncValues() {
    for (const input of form.elements) {
      const out = input.nextElementSibling;
      if (!out || out.tagName !== "OUTPUT") continue;
      if (input.type === "range") {
        const decimals = (input.step.split(".")[1] || "").length;
        out.textContent = Number(input.value).toFixed(decimals) + (input.name === "motif.rotate" ? "°" : "");
        input.style.setProperty("--fill", `${((input.value - input.min) / (input.max - input.min)) * 100}%`);
      } else {
        out.textContent = input.value.toUpperCase();
      }
    }
  }

  let saveTimer;
  function changed() {
    renderPreview();
    renderLibrary();
    if (selection.kind === "custom") {
      const index = custom.findIndex((c) => c.id === selection.id);
      custom[index] = structuredClone(draft);
      clearTimeout(saveTimer);
      saveTimer = setTimeout(persist, 300);
    }
  }

  form.addEventListener("input", (e) => {
    const input = e.target;
    if (!input.name) return;
    setPath(draft, input.name, input.type === "range" ? Number(input.value) : input.value);
    syncValues();
    changed();
  });

  nameInput.addEventListener("input", () => {
    draft.name = nameInput.value.trim() || "Untitled";
    changed();
  });

  function select(kind, id) {
    selection = { kind, id };
    draft = structuredClone(source());
    fillControls();
    renderPreview();
    renderLibrary();
  }

  $(".library").addEventListener("click", (e) => {
    const swatch = e.target.closest(".swatch");
    if (swatch) select(swatch.dataset.kind, swatch.dataset.id);
  });

  // ---------- Actions ----------

  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const between = (min, max, step = 0.01) => Math.round((min + Math.random() * (max - min)) / step) * step;
  const randomColor = (light) => oklchToHex(light, light > 0.9 ? 0.04 : 0.14, Math.floor(Math.random() * 360));

  // Colour pickers need hex, so random colours are generated in OKLCH and converted
  function oklchToHex(L, C, h) {
    const a = C * Math.cos((h * Math.PI) / 180);
    const b = C * Math.sin((h * Math.PI) / 180);
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
    const rgb = [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ].map((x) => {
      const v = x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;
      return Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, "0");
    });
    return `#${rgb.join("")}`;
  }

  const ACTIONS = {
    save() {
      const tile = { ...structuredClone(draft), id: `t${Date.now()}` };
      if (selection.kind === "recipe" || custom.some((c) => c.name === tile.name)) tile.name = `${tile.name} copy`;
      custom.push(tile);
      persist();
      select("custom", tile.id);
    },

    random() {
      // keep the motif readable: a light accent on a dark glaze or the other way round
      const baseLight = pick([0.25, 0.4, 0.5, 0.85, 0.93]);
      const accentLight = () => (baseLight > 0.6 ? pick([0.3, 0.4, 0.5]) : pick([0.8, 0.88, 0.95]));
      const accent = randomColor(accentLight());
      Object.assign(draft, {
        base: randomColor(baseLight),
        motif: {
          type: pick(["flower", "diamond", "sunburst", "star", "star", "circle", "quatrefoil"]),
          color: accent,
          size: between(0.5, 0.9),
          rotate: pick([0, 0, 45, between(0, 90, 1)]),
          points: Math.floor(between(4, 12, 1)),
          count: Math.floor(between(8, 24, 1)),
          depth: between(0.25, 0.8),
        },
        corner: { type: pick(["none", "quarter", "triangle", "dot"]), color: pick([accent, randomColor(accentLight())]), size: between(0.08, 0.22) },
        frame: { type: pick(["none", "none", "ring", "square"]), color: accent, size: between(0.38, 0.46, 0.005), width: between(0.01, 0.04, 0.005) },
        center: { type: pick(["none", "dot", "ring", "eye"]), color: accent, size: between(0.04, 0.12, 0.005) },
        pattern: { type: pick(["none", "none", "lattice", "grid", "dots"]), color: accent, opacity: between(0.15, 0.4, 0.05) },
      });
      fillControls();
      changed();
    },

    reset() {
      select(selection.kind, selection.id);
    },

    markup() {
      $("textarea", dialog).value = markup(draft);
      dialog.showModal();
      $("textarea", dialog).select();
    },

    delete() {
      if (!confirm(`Delete "${draft.name}"?`)) return;
      custom = custom.filter((c) => c.id !== selection.id);
      persist();
      select("recipe", RECIPES[0].id);
    },
  };

  $(".actions").addEventListener("click", (e) => {
    const action = e.target.closest("[data-action]")?.dataset.action;
    if (action) ACTIONS[action]();
  });

  $(".copy", dialog).addEventListener("click", async (e) => {
    const textarea = $("textarea", dialog);
    try {
      await navigator.clipboard.writeText(textarea.value);
    } catch {
      textarea.select();
      document.execCommand("copy");
    }
    e.target.textContent = "Copied";
    setTimeout(() => (e.target.textContent = "Copy"), 1500);
  });

  $(".turns-toggle").addEventListener("change", (e) => wall.toggleAttribute("data-turns", e.target.checked));

  // ---------- Start ----------

  // UI only: add a read-out element after every range / colour input
  for (const input of $$('input[type="range"], input[type="color"]', form)) {
    const out = document.createElement("output");
    out.className = input.type === "range" ? "value" : "value hex";
    input.after(out);
  }

  // UI only: light / dark theme, remembered under its own key
  const themeBtn = $(".theme-toggle");
  const setTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    themeBtn.textContent = theme === "dark" ? "Light" : "Dark";
    try { localStorage.setItem("flwer-theme", theme); } catch {}
  };
  let savedTheme = "light";
  try { savedTheme = localStorage.getItem("flwer-theme") || "light"; } catch {}
  setTheme(savedTheme);
  themeBtn.addEventListener("click", () =>
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

  buildWall();
  select("recipe", RECIPES[0].id);
})();
