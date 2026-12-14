const $ = s => document.querySelector(s);
const PRODUCTS = CATEGORIES.flatMap((c, i) => ITEMS[c.id].map(([name, price, old], j) =>
  ({ id: `${c.id}-${j + 1}`, cat: c, name, price, old })));

// Replace a file in images/ (same name) to show your own photo
const img = (id, alt) =>
  `<img src="${window.EMBED?.[id] || "images/" + id + ".jpg"}" alt="${alt}">`;
const money = n => "₹" + n.toLocaleString("en-IN");

// Banner slides: images/hero.jpg, hero-2.jpg to hero-5.jpg
const SLIDES = ["hero", "hero-2", "hero-3", "hero-4", "hero-5"];
$("#hero").innerHTML = SLIDES.map(id => img(id, "Boutique banner")).join("") +
  `<div><h1>Decorations that make your muhurtham shine</h1><a class="btn" href="#contact">Customise your design</a></div>`;
const slides = document.querySelectorAll("#hero img");
let current = 0;
slides[0].classList.add("on");
// keeps rounded corners on the photo itself, whatever its shape
slides.forEach(i => { const fit = () => i.style.setProperty("--r", i.naturalWidth / i.naturalHeight); i.complete ? fit() : i.onload = fit; });
setInterval(() => {
  slides[current].classList.remove("on");
  current = (current + 1) % slides.length;
  slides[current].classList.add("on");
}, 4000);

const SERVICE_ITEMS = SERVICES.map((name, i) => ({ id: `service-${i + 1}`, name }));
$("#serviceList").innerHTML = SERVICE_ITEMS.map(p =>
  `<a class="card" href="#contact-${p.id}">${img(p.id, p.name)}<h3>${p.name}</h3><span>Enquire now</span></a>`).join("");
document.querySelectorAll(".ig").forEach(a => a.href = SHOP.instagram);
document.querySelectorAll(".wa").forEach(a => a.href = `https://wa.me/${SHOP.whatsapp}`);
$("#cats").innerHTML = CATEGORIES.map((c, i) =>
  `<a href="#${c.id}">${img("cat-" + c.id, c.name)}${c.name}</a>`).join("") +
  [["addutera", "Addutera making", 1], ["dtf", "DTF printing", 4]].map(([id, name, n]) =>
    `<a href="#contact-service-${n}">${img("cat-" + id, name)}${name}</a>`).join("");
$("#occasions").innerHTML = OCCASIONS.map((n, i) =>
  `<a href="#contact">${img("occasion-" + (i + 1), n)}<span><strong>${n}</strong><em>${["Bondam, pots and baskets","Ring trays and coconuts","Gifts and decoration","Pooja and festive decor"][i]}</em><u>Enquire now</u></span></a>`).join("");

function renderRows(q = "") {
  const build = cats => cats.map(c => {
    const list = PRODUCTS.filter(p => p.cat === c && (p.name + c.name).toLowerCase().includes(q));
    return list.length ? `<section id="${c.id}"><h2>${c.name}</h2><div class="grid">${list.map(p =>
      `<a class="card" href="#contact-${p.id}">${img(p.id, p.name)}<h3>${p.name}</h3>
       <b>${money(p.price)}</b><s>${money(p.old)}</s><span>Enquire now</span></a>`).join("")}</div></section>` : "";
  }).join("");
  const html = build(CATEGORIES.filter(c => c.id !== "makeup"));
  const makeup = build(CATEGORIES.filter(c => c.id === "makeup"));
  $("#makeupRows").innerHTML = makeup;
  $("#rows").innerHTML = html || (makeup ? "" : `<section><p>No items found. Try another word or <a class="btn" href="#contact">ask us</a></p></section>`);
}

let selected;
function route() {
  const hash = location.hash.slice(1);
  const contact = hash.startsWith("contact");
  $("#home").hidden = contact;
  $("#contactPage").hidden = !contact;
  $("#nav").classList.remove("open");
  if (!contact) { document.getElementById(hash)?.scrollIntoView(); return; }
  selected = [...PRODUCTS, ...SERVICE_ITEMS].find(p => "contact-" + p.id === hash);
  $("#chosen").innerHTML = selected
    ? `${img(selected.id, selected.name)}<h3>${selected.name}</h3>${selected.price ? `<p>${money(selected.price)} (sample price)</p>` : ""}`
    : img("contact", "Boutique photo");
  $("#cMsg").value = selected ? `I am interested in ${selected.name}.` : "I want a custom design.";
  scrollTo(0, 0);
}

$("#info").textContent = `Phone: ${SHOP.phone} | Email: ${SHOP.email}`;
$("#send").onclick = () => {
  const text = `${$("#cMsg").value}\nName: ${$("#cName").value}\nDate: ${$("#cDate").value}`;
  window.open(`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
};
$("#menuBtn").onclick = () => $("#nav").classList.toggle("open");
// Search: every typed word must match the item or its section name
const searchBox = $("#search");
const ALL = [...PRODUCTS.map(p => ({ ...p, words: `${p.name} ${p.cat.name}` })), ...SERVICE_ITEMS.map(p => ({ ...p, words: `${p.name} addu theralu services` }))];
function search() {
  const words = searchBox.value.toLowerCase().split(/\s+/).filter(Boolean);
  $("#home").classList.toggle("searching", words.length > 0);
  $("#results").hidden = !words.length;
  if (!words.length) return;
  if (location.hash.startsWith("#contact")) location.hash = "home";
  const found = ALL.filter(p => words.every(w => p.words.toLowerCase().includes(w.length > 3 ? w.replace(/s$/, "") : w)));
  $("#results").innerHTML = found.length
    ? `<h2>Search results (${found.length})</h2><div class="grid">${found.map(p => `<a class="card" href="#contact-${p.id}">${img(p.id, p.name)}<h3>${p.name}</h3>${p.price ? `<b>${money(p.price)}</b><s>${money(p.old)}</s>` : ""}<span>Enquire now</span></a>`).join("")}</div>`
    : `<h2>No items found</h2><p style="text-align:center">Try another word or <a class="btn" href="#contact">ask us</a></p>`;
  scrollTo(0, 0);
}
searchBox.oninput = search;
// choosing any link closes the search
document.addEventListener("click", e => { if (e.target.closest('a[href^="#"]')) { searchBox.value = ""; search(); } });
addEventListener("hashchange", route);
renderRows();
route();

document.querySelectorAll("img[data-id]").forEach(i => i.src = window.EMBED?.[i.dataset.id] || `images/${i.dataset.id}.jpg`);
$(".wa-video").href = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent("I would like to book a video call.")}`;
document.querySelectorAll(".fb").forEach(a => a.href = SHOP.facebook);
// The House Edit auto slider (the positions are only styled on mobile)
const edits = [...document.querySelectorAll("#edit a")];
let active = 0;
function placeEdits() {
  edits.forEach((a, i) => {
    const d = (i - active + edits.length) % edits.length;
    a.dataset.pos = d === 0 ? "mid" : d === 1 ? "right" : d === edits.length - 1 ? "left" : "hidden";
  });
}
placeEdits();
setInterval(() => { active = (active + 1) % edits.length; placeEdits(); }, 3000);
