/* ============================================================
   EDIT YOUR CONTENT HERE
   ============================================================ */
const SITE = {
  currency: "KES",

  heroTitle: "Wine worth sharing.",
  heroText: "Carefully chosen reds, whites, rosés and sparkling wines, delivered to your door countrywide.",

  about: [
    "Jais Wine & Company is a wine merchant built around good bottles and honest advice.",
    "When it comes to making wine we are the ones, count on us and we will not disappoint you."
  ],

   wines: [
    { name: "Cabernet Sauvignon", type: "Red",       origin: "South Africa", note: "Full-bodied, dark berries, soft oak.", price: 2800, image: "wine 1.jpg" },
    { name: "Merlot",             type: "Red",       origin: "Chile",        note: "Smooth and plum-rich, easy to drink.",  price: 2400, image: "wine 2.jpg" },
    { name: "Chardonnay",         type: "White",     origin: "France",       note: "Crisp apple, light butter finish.",     price: 3200, image: "white wine.jpg" },
    { name: "Sauvignon Blanc",    type: "White",     origin: "New Zealand",  note: "Fresh citrus and tropical fruit.",      price: 2900, image: "wine 3.jpg" },
    { name: "Provence Rosé",      type: "Rosé",      origin: "France",       note: "Pale, dry, strawberry and melon.",      price: 3000, image: "rose wine.jpg" },
    { name: "Prosecco Brut",      type: "Sparkling", origin: "Italy",        note: "Lively bubbles, green apple, pear.",    price: 3500, image: "sparkling.jpg" }
  ],
  contact: {
    phone: "+254 100163120",
    whatsapp: "254100163120",
    email: "orders@jaiswine.com",
    address: "Nairobi, Kenya",
    hours: "Mon–Sat, 9am–7pm"
  }
};

/* ============================================================
   Page logic
   ============================================================ */
const $ = id => document.getElementById(id);
const money = n => `${SITE.currency} ${n.toLocaleString()}`;

$("heroTitle").textContent = SITE.heroTitle;
$("heroText").textContent = SITE.heroText;
$("year").textContent = new Date().getFullYear();

SITE.about.forEach(t => {
  const p = document.createElement("p");
  p.textContent = t;
  $("aboutText").appendChild(p);
});

const types = ["All", ...new Set(SITE.wines.map(w => w.type))];
let activeType = "All";

function renderFilters() {
  $("filters").innerHTML = "";
  types.forEach(t => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = t;
    b.setAttribute("aria-pressed", t === activeType);
    b.onclick = () => { activeType = t; renderFilters(); renderWines(); };
    $("filters").appendChild(b);
  });
}

function renderWines() {
  $("wineGrid").innerHTML = "";
  SITE.wines.filter(w => activeType === "All" || w.type === activeType).forEach(w => {
    const card = document.createElement("article");
    card.className = "card " + w.type;
        card.innerHTML = `<img alt=""><h3></h3><div class="type"></div><p></p><div class="price"></div><button type="button">Order this wine</button>`;
    const img = card.querySelector("img");
    if (w.image) {
  img.src = w.image;
  img.alt = w.name + " bottle";
  img.onerror = () => {
    const msg = document.createElement("div");
    msg.textContent = "Photo not found: " + w.image;
    msg.style.cssText = "color:#a3162b;font-size:.85rem";
    img.replaceWith(msg);
  };
} else { img.remove(); }
    card.querySelector("h3").textContent = w.name;
    card.querySelector(".type").textContent = `${w.type} · ${w.origin}`;
    card.querySelector("p").textContent = w.note;
    card.querySelector(".price").textContent = `${money(w.price)} per bottle`;
    card.querySelector("button").onclick = () => {
      $("wine").value = w.name;
      updateTotal();
      $("order").scrollIntoView({ behavior: "smooth" });
      $("qty").focus({ preventScroll: true });
    };
    $("wineGrid").appendChild(card);
  });
}

SITE.wines.forEach(w => {
  const o = document.createElement("option");
  o.value = w.name;
  o.textContent = `${w.name} (${w.type}) – ${money(w.price)}`;
  $("wine").appendChild(o);
});

function updateTotal() {
  const wine = SITE.wines.find(w => w.name === $("wine").value);
  const qty = Math.max(0, parseInt($("qty").value, 10) || 0);
  $("total").textContent = wine ? `Total: ${money(wine.price * qty)}` : "";
}
$("wine").onchange = updateTotal;
$("qty").oninput = updateTotal;

$("orderForm").addEventListener("submit", e => {
  e.preventDefault();
  const wine = SITE.wines.find(w => w.name === $("wine").value);
  const qty = parseInt($("qty").value, 10);
  const name = $("name").value.trim();
  const phone = $("phone").value.trim();
  const address = $("address").value.trim();

  if (!name || !phone || !address) { $("error").textContent = "Please fill in your name, phone number and delivery address."; return; }
  if (!qty || qty < 1) { $("error").textContent = "Enter at least 1 bottle."; return; }
  $("error").textContent = "";

  const total = money(wine.price * qty);
  const msg =
`New order – Jais Wine & Company
Wine: ${wine.name} x ${qty}
Total: ${total}
Name: ${name}
Phone: ${phone}
Address: ${address}
Notes: ${$("notes").value.trim() || "None"}`;

  const c = SITE.contact;
  const box = $("confirm");
  box.hidden = false;
  box.innerHTML = `<h3>Almost done, ${name.replace(/</g, "&lt;")}</h3>
    <p>Your order for ${qty} × ${wine.name} (${total}) is ready. Tap a button below to send it to us.</p>`;

  if (c.whatsapp) {
    const a = document.createElement("a");
    a.className = "btn";
    a.textContent = "Send on WhatsApp";
    a.target = "_blank"; a.rel = "noopener";
    a.href = `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(msg)}`;
    box.appendChild(a);
  }
  if (c.email) {
    const m = document.createElement("a");
    m.className = "btn";
    m.style.marginLeft = ".6rem";
    m.textContent = "Send by email";
    m.href = `mailto:${c.email}?subject=${encodeURIComponent("New order – " + name)}&body=${encodeURIComponent(msg)}`;
    box.appendChild(m);
  }
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

const c = SITE.contact;
const rows = [
  ["Phone", c.phone, c.phone && `tel:${c.phone.replace(/\s/g, "")}`],
  ["WhatsApp", c.whatsapp && "Chat with us", c.whatsapp && `https://wa.me/${c.whatsapp}`],
  ["Email", c.email, c.email && `mailto:${c.email}`],
  ["Address", c.address],
  ["Hours", c.hours]
];
rows.forEach(([label, text, href]) => {
  if (!text) return;
  const li = document.createElement("li");
  const s = document.createElement("span");
  s.textContent = label;
  li.appendChild(s);
  if (href) { const a = document.createElement("a"); a.href = href; a.textContent = text; li.appendChild(a); }
  else li.appendChild(document.createTextNode(text));
  $("contactList").appendChild(li);
});

renderFilters();
renderWines();
updateTotal();