
const CONFIG = {
  name: "Miriam Macharia",
  roles: ["Web Developer"],   // words that type out in the hero
  intro: "I develop websitess and design them.",
  photo: "My photo.jpeg",                       // YOUR PHOTO, e.g. "photos/me.jpg"
  about: "I am Miriam and i am able to do all in relation to web development ,i got a lot of skills on this field and i am looking forward to improving myself.",
  contact: {
    phone: "+254100163120",
    email: "miriammacharia@gmail.com",
    whatsapp: "+254100163120",    
  }
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Basic text
$("#brand").textContent = CONFIG.name;
$("#heroName").textContent = CONFIG.name;
$("#footName").textContent = CONFIG.name;
$("#heroIntro").textContent = CONFIG.intro;
$("#aboutText").textContent = CONFIG.about;
$("#year").textContent = new Date().getFullYear();
document.title = CONFIG.name + " | Portfolio";

// Profile photo
const img = $("#profileImg"), photoBox = $(".hero-photo");
if (CONFIG.photo) {
  img.src = CONFIG.photo;
  img.onload = () => photoBox.classList.add("has-img");
  img.onerror = () => { $("#photoFallback").innerHTML = "Photo not found:<br>" + CONFIG.photo; };
} else {
  img.removeAttribute("src");
}

// Typing animation
(function typing() {
  const el = $("#typed"), words = CONFIG.roles;
  let w = 0, c = 0, del = false;
  (function tick() {
    const word = words[w];
    el.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1400); }
    if (del && c === 0) { del = false; w = (w + 1) % words.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 45 : 90);
  })();
})();

// Facts
CONFIG.facts.forEach(f => {
  const d = document.createElement("div");
  d.className = "fact";
  d.innerHTML = "<b></b><span></span>";
  $("b", d).textContent = f.value;
  $("span", d).textContent = f.label;
  $("#facts").appendChild(d);
});

// Projects + filter buttons
const cats = ["All", ...new Set(CONFIG.projects.map(p => p.category))];
cats.forEach((c, i) => {
  const b = document.createElement("button");
  b.className = "chip" + (i === 0 ? " on" : "");
  b.textContent = c;
  b.onclick = () => {
    $$(".chip").forEach(x => x.classList.remove("on"));
    b.classList.add("on");
    $$(".card").forEach(card => card.classList.toggle("hide", c !== "All" && card.dataset.cat !== c));
  };
  $("#filters").appendChild(b);
});

CONFIG.projects.forEach((p, i) => {
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.cat = p.category;
  card.style.animationDelay = (i * 0.08) + "s";
  card.innerHTML =
    '<div class="thumb"></div><div class="card-body"><span class="tag"></span><h3></h3><p></p></div>';
  $(".tag", card).textContent = p.category;
  $("h3", card).textContent = p.title;
  $("p", card).textContent = p.text;

  const thumb = $(".thumb", card);
  if (p.image) {
    const im = new Image();
    im.src = p.image; im.alt = p.title; im.loading = "lazy";
    im.onerror = () => { thumb.innerHTML = '<div class="ph">Image not found:<br>' + p.image + '</div>'; };
    thumb.appendChild(im);
  } else {
    thumb.innerHTML = '<div class="ph">Your project image<br><small>set image in CONFIG.projects</small></div>';
  }
  if (p.link) {
    const a = document.createElement("a");
    a.className = "link"; a.href = p.link; a.target = "_blank"; a.rel = "noopener";
    a.textContent = "View project →";
    a.onclick = e => e.stopPropagation();
    $(".card-body", card).appendChild(a);
  }
  card.onclick = () => openBox(p);
  $("#projects").appendChild(card);
});

// Lightbox
const box = $("#lightbox");
function openBox(p) {
  if (!p.image) return;
  $("img", box).src = p.image;
  $("#lbCaption").textContent = p.title;
  box.classList.add("on");
}
box.onclick = () => box.classList.remove("on");
document.addEventListener("keydown", e => { if (e.key === "Escape") box.classList.remove("on"); });

// Skills
CONFIG.skills.forEach(s => {
  const d = document.createElement("div");
  d.innerHTML = '<div class="skill-top"><span></span><span></span></div><div class="bar"><i></i></div>';
  const [n, v] = $$("span", d);
  n.textContent = s.name; v.textContent = s.level + "%";
  $("I am able to do a lot in relation to technology", d).dataset.level = s.level;
  $("I can develop websites ,I can also test the already made websites").appendChild(d);
});

// Contact list
const c = CONFIG.contact, list = $("#contactList");
function row(label, html) { list.insertAdjacentHTML("beforeend", "<li><span>" + label + "</span>" + html + "</li>"); }
if (c.phone) row("Phone", '<a href="tel:0119163120' + c.phone.replace(/\s/g, "") + '">' + c.phone + "</a>");
if (c.email) row("Email", '<a href="mailto:miriammacharia@gmail.com' + c.email + '">' + c.email + "</a>");
if (c.whatsapp) row("WhatsApp", '<a href="https://wa.me/' + c.whatsapp + '" target="_blank" rel="noopener">Chat with me</a>');
if (c.instagram) row("Instagram", '<a href="' + c.instagram + '" target="_blank" rel="noopener">Follow me</a>');

// Contact form: opens the visitor's email app with the message filled in
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const body = d.get("message") + "\n\nFrom: " + d.get("name") + " (" + d.get("email") + ")";
  location.href = "mailto:" + c.email + "?subject=" + encodeURIComponent("Message from " + d.get("name")) +
    "&body=" + encodeURIComponent(body);
  $("#msg").textContent = "Opening your email app...";
});

// Dark / light mode (remembered if the browser allows it)
const root = document.documentElement, btn = $("#themeBtn");
function setTheme(t) {
  root.dataset.theme = t;
  btn.textContent = t === "dark" ? "☀" : "☾";
  try { localStorage.setItem("theme", t); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
btn.onclick = () => setTheme(root.dataset.theme === "dark" ? "light" : "dark");

// Scroll reveal + skill bars
const io = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  en.target.classList.add("in");
  $$("i[data-level]", en.target).forEach(i => i.style.width = i.dataset.level + "%");
  io.unobserve(en.target);
}), { threshold: .15 });
$$(".reveal").forEach(el => io.observe(el));