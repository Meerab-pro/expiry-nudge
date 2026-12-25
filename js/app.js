// app.js — runs the page: saving, the list, the "Use tonight" card and the buttons.

const STORE_KEY = "expiryNudge.v1";
const $ = id => document.getElementById(id);

// ---------- Dates (always "YYYY-MM-DD" in local time) ----------
const pad = n => String(n).padStart(2, "0");
const isoDate = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromIso = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const today = () => isoDate(new Date());
const addDays = (s, n) => { const d = fromIso(s); d.setDate(d.getDate() + n); return isoDate(d); };
const daysBetween = (a, b) => Math.round((fromIso(b) - fromIso(a)) / 86400000);
const money = n => "$" + n.toFixed(2);
const niceDate = s => fromIso(s).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });

// ---------- Saving in the browser ----------
// Each item: { id, foodId, bought, expires, price (number or null), status: "fresh" | "used" | "tossed", done }
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORE_KEY));
    return Array.isArray(data) ? data.filter(i => i && FOOD_BY_ID[i.foodId]) : [];
  } catch {
    return []; // broken or blocked storage: start empty instead of crashing
  }
}
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(items)); } catch { /* private mode */ }
}

let items = load();
let pending = [];      // rows waiting in the review step
let recipePick = 0;    // which recipe idea is showing ("Another idea" moves this on)

// ---------- Days left, colour and wording ----------
const KEEP_TEXT = { fridge: "keep in the fridge", counter: "keep on the counter", pantry: "keep in the cupboard" };
const daysLeft = item => daysBetween(today(), item.expires);
function level(d) {
  if (d <= 1) return "red";
  if (d <= 3) return "amber";
  return "green";
}
function leftText(d) {
  if (d < -1) return `Expired ${-d} days ago`;
  if (d === -1) return "Expired yesterday";
  if (d === 0) return "Goes off today";
  if (d === 1) return "1 day left";
  return `${d} days left`;
}
const fresh = () => items.filter(i => i.status === "fresh")
  .sort((a, b) => a.expires.localeCompare(b.expires) || FOOD_BY_ID[a.foodId].name.localeCompare(FOOD_BY_ID[b.foodId].name));

// ---------- Drawing the page ----------
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  for (const c of children) {
    if (c === null || c === undefined || c === false) continue; // skip "nothing" instead of writing "null"
    node.append(c);
  }
  return node;
}

function render() {
  renderStats();
  renderTonight();
  renderList();
}

function renderStats() {
  const month = today().slice(0, 7);
  const done = items.filter(i => i.done && i.done.startsWith(month));
  const used = done.filter(i => i.status === "used");
  const tossed = done.filter(i => i.status === "tossed");
  const total = list => list.reduce((sum, i) => sum + (typeof i.price === "number" ? i.price : 0), 0);
  $("stats").textContent = `This month: ${used.length} used, ${tossed.length} thrown away` +
    ` · You saved ${money(total(used))} · Wasted ${money(total(tossed))}`;
}

function renderList() {
  const list = fresh();
  const ul = $("list");
  ul.replaceChildren();
  $("count").textContent = list.length ? `(${list.length})` : "";
  $("empty").hidden = list.length > 0;
  $("remindAll").hidden = !list.some(i => daysLeft(i) >= 0);

  for (const item of list) {
    const food = FOOD_BY_ID[item.foodId];
    const d = daysLeft(item);
    ul.append(el("li", { class: `item lvl-${level(d)}` },
      el("span", { class: "emoji", "aria-hidden": "true" }, food.emoji),
      el("div", { class: "info" },
        el("span", { class: "name" }, food.name),
        el("span", { class: "meta" }, `Bought ${niceDate(item.bought)} · ${KEEP_TEXT[food.keep]}`)),
      el("span", { class: "left" }, leftText(d)),
      el("div", { class: "acts" },
        el("button", { class: "btn small used", onclick: () => mark(item.id, "used") }, "✓ Used"),
        el("button", { class: "btn small tossed", onclick: () => mark(item.id, "tossed") }, "🗑 Thrown away"),
        d >= 0 ? el("button", { class: "btn small remind", "aria-label": `Remind me about ${food.name}`,
          title: "Add a reminder to your calendar", onclick: () => remind([item]) },
          "🔔", el("span", { class: "lbl" }, " Remind me")) : null),
    ));
  }
}

// Does this recipe use this food? (matches its group, like "berry", or the exact food, like "bananas")
const fits = (list, item) => list.includes(FOOD_BY_ID[item.foodId].cat) || list.includes(item.foodId);

// Score every recipe against the foods going off soonest; best first.
// Each food the recipe uses is worth 10 points, so using MORE foods always wins.
// On top, the soonest food adds 3, the next 2, the next 1, to break ties.
function rankRecipes(soon) {
  return RECIPES
    .filter(r => !r.must || soon.some(it => fits(r.must, it)))
    .map((r, idx) => ({
      r, idx,
      score: soon.reduce((s, it, i) => s + (fits(r.uses, it) ? 10 + (3 - i) : 0), 0),
    }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score || a.idx - b.idx)
    .map(x => x.r);
}

const joinNames = names => names.length < 2 ? names.join("")
  : names.slice(0, -1).join(", ") + " and " + names[names.length - 1];

function renderTonight() {
  const box = $("tonight");
  const all = fresh();
  const expired = all.filter(i => daysLeft(i) < 0);
  const soon = all.filter(i => daysLeft(i) >= 0).slice(0, 3);
  box.hidden = all.length === 0;
  box.replaceChildren();
  if (!all.length) return;

  box.append(el("h2", { id: "tonightTitle" }, "🍽️ Use tonight"));

  if (expired.length) {
    box.append(el("p", { class: "warn" },
      `⚠️ Past its date: ${joinNames(expired.map(i => FOOD_BY_ID[i.foodId].name))}. Check it — if in doubt, throw it out.`));
  }
  if (!soon.length) return;

  box.append(el("ul", { class: "soon" }, ...soon.map(i => {
    const f = FOOD_BY_ID[i.foodId], d = daysLeft(i);
    return el("li", { class: `chip lvl-${level(d)}` }, `${f.emoji} ${f.name}`, el("b", {}, leftText(d)));
  })));

  const ranked = rankRecipes(soon);
  if (!ranked.length) return;
  const recipe = ranked[recipePick % ranked.length];
  const usedHere = soon.filter(i => fits(recipe.uses, i));
  const leftOut = soon.filter(i => !usedHere.includes(i));
  // Foods to name in the steps: everything used, except the base of the dish
  const extras = usedHere.filter(i => !fits(recipe.base || [], i));
  const list = joinNames(extras.map(i => FOOD_BY_ID[i.foodId].name.toLowerCase()));
  const steps = recipe.steps.filter(s => list || !s.includes("{list}")); // no extras: drop "top with ..." steps

  box.append(el("div", { class: "recipe" },
    el("h3", {}, `${recipe.emoji} ${recipe.title}`),
    el("p", { class: "uses" }, el("b", {}, `Uses your ${usedHere.map(i => FOOD_BY_ID[i.foodId].name.toLowerCase()).join(", ")}`)),
    el("p", { class: "need" }, `You'll also need: ${recipe.extra}.`),
    el("ol", {}, ...steps.map(s => el("li", {}, s.replace("{list}", list)))),
    leftOut.length ? el("p", { class: "hint" }, `Also eat soon: ${joinNames(leftOut.map(i => FOOD_BY_ID[i.foodId].name.toLowerCase()))}.`) : null,
    ranked.length > 1 ? el("button", { class: "btn ghost", onclick: () => { recipePick++; renderTonight(); } }, "↻ Another idea") : null,
  ));
}

// ---------- Reminders (calendar file) ----------
// One event at 9:00 am the day before each food goes off. If that day has already
// passed, the reminder goes on today instead. Foods going off on the same day share one event.
function remind(list) {
  list = list.filter(i => daysLeft(i) >= 0);
  if (!list.length) return showToast("Nothing to remind you about yet.");
  const byDay = new Map();
  for (const item of list) {
    let day = addDays(item.expires, -1);
    if (day < today()) day = today();
    if (!byDay.has(day)) byDay.set(day, []);
    byDay.get(day).push(item);
  }
  const events = [...byDay].map(([day, group]) => {
    const names = joinNames(group.map(i => FOOD_BY_ID[i.foodId].name.toLowerCase()));
    return {
      uid: group.map(i => i.id).join("-"),
      day,
      title: `Use your ${names} today`,
      description: group.map(i => `${FOOD_BY_ID[i.foodId].name}: goes off ${niceDate(i.expires)}`).join("\n") +
        "\nFrom Expiry Nudge. Always check with your eyes and nose.",
    };
  });
  const name = list.length === 1 ? FOOD_BY_ID[list[0].foodId].id : "all-food";
  downloadIcs(`expiry-nudge-${name}.ics`, makeIcs(events));
  showToast(list.length === 1
    ? "Calendar file downloaded. Open it to add the reminder."
    : `Calendar file with ${events.length} reminder${events.length === 1 ? "" : "s"} downloaded. Open it to add them.`);
}

// ---------- Used / Thrown away (with undo) ----------
let toastTimer;
function mark(id, status) {
  const item = items.find(i => i.id === id);
  if (!item) return;
  item.status = status;
  item.done = today();
  save();
  recipePick = 0;
  render();
  const name = FOOD_BY_ID[item.foodId].name;
  showToast(status === "used" ? `Nice — ${name} used up!` : `${name} thrown away.`, () => {
    item.status = "fresh";
    item.done = null;
    save();
    render();
  });
}

function showToast(message, onUndo) {
  const t = $("toast");
  const parts = [el("span", {}, message)];
  if (onUndo) parts.push(el("button", { class: "link", onclick: () => { onUndo(); hideToast(); } }, "Undo"));
  t.replaceChildren(...parts);
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, 6000);
}
function hideToast() { $("toast").hidden = true; }

// ---------- Add groceries ----------
function openAdd(open) {
  $("addPanel").hidden = !open;
  $("addToggle").setAttribute("aria-expanded", String(open));
  $("addToggle").textContent = open ? "Close" : "+ Add groceries";
  if (open && !$("shopDate").value) $("shopDate").value = today();
}

// Dropdown with every food, grouped, plus "skip"
function foodSelect(selected) {
  const groups = { Dairy: ["milk", "yogurt", "cheese", "cream", "egg"], "Meat & fish": ["meat", "deli", "fish", "tofu"],
    Vegetables: ["leafy", "veg", "root", "herb"], Fruit: ["fruit", "berry"], "Bread & other": ["bread", "tortilla", "grain", "dip", "sauce", "drink", "other"] };
  const sel = el("select", { "aria-label": "Which food is this?" }, el("option", { value: "" }, "Skip — not fridge food"));
  for (const [label, cats] of Object.entries(groups)) {
    const g = el("optgroup", { label });
    FOODS.filter(f => cats.includes(f.cat)).sort((a, b) => a.name.localeCompare(b.name))
      .forEach(f => g.append(el("option", { value: f.id }, `${f.emoji} ${f.name} (${f.days} days)`)));
    sel.append(g);
  }
  sel.value = selected || "";
  return sel;
}

function readReceipt() {
  const text = $("receipt").value.trim();
  if (!text) { $("receipt").focus(); return showToast("Paste a receipt or type some food first."); }
  pending = readGroceries(text);
  if (!pending.length) return showToast("Couldn't find any items. Try one food per line.");
  renderReview();
}

function renderReview() {
  const ul = $("reviewList");
  ul.replaceChildren();
  pending.forEach(row => {
    const sel = foodSelect(row.foodId);
    // Price box: filled in from the receipt if there was a price, otherwise you can type one (optional)
    const price = el("input", { type: "number", inputmode: "decimal", min: "0", step: "0.01",
      placeholder: "Price (optional)", "aria-label": "Price", class: "price" });
    if (row.price != null) price.value = row.price.toFixed(2);
    price.addEventListener("input", () => {
      const n = parseFloat(price.value);
      row.price = Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : null;
    });
    const li = el("li", { class: row.foodId ? "" : "unknown" },
      el("code", { class: "raw", title: row.raw }, row.raw.replace(/\s{2,}/g, "  ")),
      el("div", { class: "pick" }, sel, el("span", { class: "dollar", "aria-hidden": "true" }, "$"), price));
    sel.addEventListener("change", () => {
      row.foodId = sel.value || null;
      li.classList.toggle("unknown", !row.foodId);
      updateAddButton();
    });
    ul.append(li);
  });
  const found = pending.filter(r => r.foodId).length;
  $("reviewTitle").textContent = `Found ${found} food${found === 1 ? "" : "s"}` +
    (pending.length > found ? ` · ${pending.length - found} skipped` : "");
  updateAddButton();
  $("review").hidden = false;
  $("review").scrollIntoView({ behavior: "smooth", block: "start" });
}

function updateAddButton() {
  const n = pending.filter(r => r.foodId).length;
  $("addBtn").textContent = `Add ${n} to my fridge`;
  $("addBtn").disabled = n === 0;
}

function addPending() {
  const bought = $("shopDate").value || today();
  let n = 0;
  for (const row of pending) {
    if (!row.foodId) continue;
    const food = FOOD_BY_ID[row.foodId];
    items.push({ id: "f" + Date.now().toString(36) + (n++), foodId: food.id, bought,
      expires: addDays(bought, food.days), price: row.price ?? null, status: "fresh", done: null });
  }
  save();
  closeReview();
  $("receipt").value = "";
  openAdd(false);
  recipePick = 0;
  render();
  showToast(`Added ${n} food${n === 1 ? "" : "s"}.`);
  $("tonight").scrollIntoView({ behavior: "smooth", block: "start" });
}

function closeReview() { pending = []; $("review").hidden = true; }

function tryExample(ex) {
  openAdd(true);
  $("receipt").value = ex.text;
  $("shopDate").value = addDays(today(), -ex.daysAgo);
  readReceipt();
}

// ---------- Wire up buttons ----------
$("addToggle").addEventListener("click", () => openAdd($("addPanel").hidden));
// The big button in the hero: open the add box and glide down to it
$("heroAdd").addEventListener("click", () => {
  openAdd(true);
  $("addPanel").scrollIntoView({ block: "start" });
  $("receipt").focus({ preventScroll: true });
});
$("readBtn").addEventListener("click", readReceipt);
$("addBtn").addEventListener("click", addPending);
$("cancelBtn").addEventListener("click", closeReview);
$("remindAll").addEventListener("click", () => remind(fresh()));
// "Start over" asks you to tap twice, so you can't wipe everything by accident
let resetArmed = false, resetTimer;
$("resetBtn").addEventListener("click", () => {
  if (!resetArmed) {
    resetArmed = true;
    $("resetBtn").textContent = "Tap again to delete all your food and stats";
    resetTimer = setTimeout(() => { resetArmed = false; $("resetBtn").textContent = "Start over"; }, 5000);
    return;
  }
  clearTimeout(resetTimer);
  resetArmed = false;
  $("resetBtn").textContent = "Start over";
  items = [];
  save();
  render();
  showToast("Everything deleted. Fresh start!");
});
EXAMPLES.forEach(ex => $("exampleBtns").append(el("button", { class: "btn chip-btn", onclick: () => tryExample(ex) }, ex.label)));

render();
if (!fresh().length) openAdd(true); // first visit: show the add box straight away
