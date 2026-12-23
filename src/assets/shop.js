import { initCreator } from "./creator.js";

const root = document.body.dataset.root;
const catalog = JSON.parse(document.querySelector("#catalog").textContent);
const lookup = id => catalog.find(p => p.id === id);
const dialog = document.querySelector("dialog");
const results = document.querySelector("#results");
const feedback = document.querySelector("#feedback");
const find = document.querySelector("#find");
const query = find.querySelector("input");
const cart = document.querySelector("#cart");
const message = cart.querySelector("textarea");
const labels = { cart: "Koszyk", find: "Szukaj", likes: "Ulubione", nav: "Menu" };
const storageKey = "li-modeli:selection:v1";
let panel;
let bag = [];
let likes = [];

function warn(error) {
  if (!(error instanceof DOMException || error instanceof SyntaxError)) throw error;
  document.querySelector("#storage-warning").hidden = false;
}

try {
  const stored = JSON.parse(localStorage.getItem(storageKey));
  if (stored) {
    if (!Array.isArray(stored.likes) || !Array.isArray(stored.bag)) throw new SyntaxError("Nieprawidłowy zapis koszyka");
    likes = stored.likes.filter(lookup);
    bag = stored.bag.filter(item => lookup(item) || (typeof item?.base === "string" &&
      Array.isArray(item.fruits) && item.fruits.length && item.fruits.every(f => typeof f === "string")));
  }
} catch (error) {
  warn(error);
}

function refresh() {
  document.querySelector("#count").textContent = bag.length;
  document.querySelectorAll("[data-heart]").forEach(btn => btn.setAttribute("aria-pressed", likes.includes(btn.dataset.heart)));
}

function save() {
  refresh();
  try {
    localStorage.setItem(storageKey, JSON.stringify({ bag, likes }));
  } catch (error) {
    warn(error);
  }
}

function add(item) {
  bag.push(item);
  save();
  openPanel("cart");
}

function describe(item) {
  if (typeof item === "string") return lookup(item).name;
  return `Własny naszyjnik · baza: ${item.base} · ${item.fruits.join(" → ")}`;
}

function result(item, index) {
  const p = lookup(item);
  const row = document.createElement("div");
  row.className = "result";
  const img = new Image();
  img.src = `${root}img/${p?.image ?? "kreator"}.webp`;
  img.alt = "";
  const name = document.createElement(p ? "a" : "div");
  if (p) name.href = root + p.url.slice(1);
  name.textContent = describe(item);
  const price = document.createElement("small");
  price.textContent = p ? `${p.price} zł${p.preview ? " · wizualizacja" : ""}` : "Do wyceny";
  name.append(price);
  row.append(img, name);
  if (panel !== "find") {
    const button = document.createElement("button");
    button.textContent = "Usuń";
    button.setAttribute("aria-label", `Usuń: ${describe(item)}`);
    button.onclick = () => {
      const items = panel === "cart" ? bag : likes;
      items.splice(index, 1);
      save();
      render();
      const buttons = results.querySelectorAll("button");
      (buttons[index] ?? buttons[index - 1] ?? document.querySelector("#dismiss")).focus();
    };
    row.append(button);
  }
  return row;
}

function render() {
  feedback.textContent = "";
  message.hidden = true;
  results.replaceChildren();
  cart.hidden = panel !== "cart" || !bag.length;
  document.querySelector("#prices").hidden = true;
  if (panel === "nav") return;

  let items = panel === "cart" ? bag : likes;
  if (panel === "find") {
    const term = query.value.trim().toLocaleLowerCase("pl");
    items = catalog.filter(p => `${p.name} ${p.description}`.toLocaleLowerCase("pl").includes(term)).map(p => p.id);
  }
  if (!items.length) {
    results.textContent = { find: "Nie znaleziono wzorów.", cart: "Twój koszyk jest pusty.", likes: "Nie masz jeszcze ulubionych wzorów." }[panel];
    return;
  }
  results.append(...items.map(result));
  document.querySelector("#prices").hidden = panel === "cart";
  if (panel === "cart") {
    const sum = bag.reduce((total, item) => total + (lookup(item)?.price ?? 0), 0);
    const custom = bag.some(item => typeof item !== "string");
    document.querySelector("#subtotal").textContent = sum
      ? `Orientacyjnie: ${sum} zł${custom ? " + projekty do wyceny" : ""}`
      : "Wycena indywidualna";
    message.value = `Cześć! Proszę o wycenę i potwierdzenie dostępności:\n${bag.map(describe).join("\n")}`;
  }
}

function openPanel(key) {
  panel = key;
  document.querySelector("#panel-title").textContent = labels[key];
  document.querySelector("#nav").hidden = key !== "nav";
  find.hidden = key !== "find";
  query.value = "";
  render();
  dialog.showModal();
  dialog.scrollTop = 0;
  if (key === "find") query.focus();
}

document.querySelectorAll("[data-panel]").forEach(btn => btn.onclick = () => openPanel(btn.dataset.panel));
document.querySelector("#dismiss").onclick = () => dialog.close();
dialog.onclick = event => {
  if (event.target === dialog && event.clientX < dialog.getBoundingClientRect().left) dialog.close();
};
query.oninput = render;
document.querySelectorAll("[data-add]").forEach(btn => btn.onclick = () => add(btn.dataset.add));
document.querySelectorAll("[data-heart]").forEach(btn => btn.onclick = () => {
  const id = btn.dataset.heart;
  if (likes.includes(id)) likes = likes.filter(item => item !== id);
  else likes.push(id);
  save();
});
document.querySelector("#copy").onclick = async () => {
  message.hidden = false;
  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(message.value);
      feedback.textContent = "Zapytanie skopiowane.";
      return;
    } catch (error) {
      if (!(error instanceof DOMException)) throw error;
    }
  }
  message.focus();
  message.select();
  feedback.textContent = "Brak dostępu do schowka. Skopiuj zaznaczoną treść ręcznie.";
};

const slides = document.querySelectorAll(".slides a");
let current = 0;
document.querySelectorAll(".controls button").forEach((btn, i) => btn.onclick = () => {
  slides[current].hidden = true;
  current = (current + (i ? 1 : -1) + slides.length) % slides.length;
  slides[current].hidden = false;
  document.querySelector(".controls span").textContent = String(current + 1).padStart(2, "0");
});
if (document.querySelector(".builder")) initCreator(add);
refresh();
