// ================= 1. GERMAN TEXTS =================
// English is written in index.html. Here is the German version of each text.
const german = {
  n1: "Startseite",
  n2: "Über mich",
  n3: "Erfahrung",
  n4: "Projekte",
  n5: "Fähigkeiten &amp; Ausbildung",
  n7: "Abseits der Daten",
  n8: "Kontakt",

  badge: "Auf der Suche nach einem 6-monatigen Praktikum in IT, Data Analytics oder Digitalisierung · ab März 2027",
  hello: "Hallo, ich bin",
  role: "Studentin Digital Business &amp; Data Science",
  intro: "Ich erkunde gerne Daten, entdecke Erkenntnisse und nutze Technologie, um geschäftliche Probleme zu lösen. Willkommen in meinem Portfolio!",
  btn_projects: "Meine Projekte ansehen",
  city: "Hamburg, Deutschland",
  f_ups: "2 Jahre",
  f_ups2: "Teilzeit bei UPS",
  f_from: "Ab 03/2027",
  f_intern: "verfügbar für ein Praktikum",
  l_about: "Lerne mich kennen",
  l_exp: "Wo ich arbeite",
  l_proj: "Was ich gebaut habe",
  l_skills: "Was ich kann",
  l_beyond: "Abseits der Arbeit",
  l_contact: "Kontakt",

  about1: "Ich studiere <strong>Digital Business &amp; Data Science (B.Sc.)</strong> an der University of Europe for Applied Sciences in Hamburg und habe <strong>zwei Jahre Teilzeiterfahrung bei UPS</strong>.",
  about2: "Bei der Arbeit verarbeite ich täglich Datensätze und prüfe Exportdokumente – Genauigkeit ist für mich selbstverständlich. In eigenen Projekten nutze ich <strong>SQL, PostgreSQL, Python und Power BI</strong>, um Daten zu bereinigen, Geschäftsfragen zu beantworten und Dashboards zu erstellen.",
  about3: "Abseits der Daten liebe ich Ausdauer-Herausforderungen – vom Halbmarathon bis zum 50-km-Marsch.",
  st1: "Kundendatensätze bereinigt",
  st2: "Datensätze pro Schicht bei UPS",
  st3: "R² in meinem Regressionsprojekt",
  st4: "längster geschaffter Marsch",

  job_date: "12/2024 – heute",
  job_title: "Mitarbeiterin Lagerlogistik &amp; Exportabwicklung",
  job_where: "UPS · Hamburg · Teilzeit",
  es1: "Datensätze pro Schicht",
  es2b: "2 Jahre",
  es2: "Teilzeiterfahrung",
  es_skills: "Fähigkeiten, die ich täglich nutze",
  es_tags: "<span>Dateneingabe</span><span>Genauigkeit</span><span>Exportdokumente</span><span>Dokumentation</span><span>Teamarbeit</span>",
  job_list: "<li>Erfassung und Bearbeitung von ca. 60–70 Datensätzen pro Vier-Stunden-Schicht</li><li>Vorbereitung und Prüfung von Exportdokumenten auf Richtigkeit und Vollständigkeit</li><li>Kontrolle beschädigter Pakete und Dokumentation von Schadensberichten</li><li>Unterstützung bei administrativen Aufgaben im Lager- und Exportbereich</li>",

  p1_title: "Analyse des Kundenverhaltens",
  p1_text: "3.900 Kundendatensätze in Python bereinigt, eine PostgreSQL-Datenbank aufgebaut, 10 Geschäftsfragen mit SQL beantwortet und ein Power-BI-Dashboard mit KPIs erstellt.",
  p2_title: "Produkt- &amp; Umsatzanalyse",
  p2_text: "Datenqualität geprüft (fehlende Preise, Duplikate, Produkte ohne Bestellungen), Kunden und Produkte mit CASE WHEN segmentiert und den Umsatz nach Altersgruppe und Preiskategorie analysiert.",
  p3_title: "Regressionsanalyse von Baumdaten",
  p3_text: "Baumalter und Baumhöhe mit Python analysiert, lineare vs. polynomiale Regression verglichen (R² 0,90 / 0,999) und die Ergebnisse mit Matplotlib visualisiert.",
  tag_q: "Datenqualität",
  tag_s: "Segmentierung",
  gh: "Auf GitHub ansehen",

  skills: "Fähigkeiten",
  sk_data: "Daten &amp; Programmierung",
  sk_bi: "Analyse &amp; BI",
  sk_bi_tags: "<span>Dashboards &amp; KPIs</span><span>Datenbereinigung</span><span>EDA</span><span>Reporting</span><span>MS Office</span>",
  sk_soft: "Soft Skills",
  sk_soft_tags: "<span>Genauigkeit</span><span>Teamarbeit</span><span>Problemlösung</span><span>Kommunikation</span>",
  sk_lang: "Sprachen",
  sk_lang_tags: "<span>Englisch C1</span><span>Deutsch B1</span><span>Hindi (Muttersprache)</span>",
  edu: "Ausbildung",
  uni_date: "09/2024 – 02/2028 (voraussichtlich)",
  uni_focus: "Schwerpunkte: Data Analytics, Big Data, Programmierung &amp; IT, Digital Business",
  school: "Hochschulreife (Higher Secondary Education)",
  school_where: "Central Board of Secondary Education (CBSE), Indien",
  certs: "Zertifikate",
  sk_libs: "Python-Bibliotheken",
  lg_en: "Englisch",
  lg_de: "Deutsch",
  lg_native: "Muttersprache",

  b1: "30 km geschafft",
  b2: "50 km geschafft",
  b4_t: "Halbmarathon",
  b4: "Halbmarathon und Community-Läufe in Hamburg",

  form_title: "Oder schreiben Sie mir eine Nachricht",
  form_send: "Nachricht senden",
  ph_name: "Ihr Name",
  ph_email: "Ihre E-Mail",
  ph_msg: "Ihre Nachricht",
  c_title: "Lassen Sie uns zusammenarbeiten!",
  c_text: "Sie suchen ab März 2027 eine Praktikantin? Ich freue mich auf Ihre Nachricht.",
};

// ================= 2. LANGUAGE SWITCH =================
const translatable = document.querySelectorAll("[data-i18n]");
translatable.forEach((el) => (el.dataset.en = el.innerHTML));

function setLanguage(lang) {
  translatable.forEach((el) => {
    const key = el.dataset.i18n;
    el.innerHTML = lang === "de" && german[key] ? german[key] : el.dataset.en;
  });
  // placeholders inside the contact form
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    if (!el.dataset.enPh) el.dataset.enPh = el.placeholder;
    const key = el.dataset.i18nPh;
    el.placeholder = lang === "de" && german[key] ? german[key] : el.dataset.enPh;
  });
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
  try { localStorage.setItem("lang", lang); } catch (e) {}
}
document.querySelectorAll(".lang-btn").forEach((btn) => btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));
let savedLang = "en";
try { savedLang = localStorage.getItem("lang") || "en"; } catch (e) {}
setLanguage(savedLang);

// ================= 3. TOP MENU: phone button + highlight current section =================
const menu = document.getElementById("menu");
const navbar = document.getElementById("navbar");
document.getElementById("menuBtn").addEventListener("click", () => menu.classList.toggle("open"));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("open")));

const sections = document.querySelectorAll("main section[id]");
const progress = document.getElementById("progress");
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 10);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  toTop.classList.toggle("show", window.scrollY > 600);
  let current = "home";
  sections.forEach((s) => { if (window.scrollY >= s.offsetTop - 200) current = s.id; });
  menu.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
});

// ================= 4. FADE IN ON SCROLL =================
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ================= 5. BEYOND DATA PHOTOS =================
// Each card loads images/<folder>/1.jpg, 2.jpg, 3.jpg ... until a number is missing.
const MAX_PHOTOS = 20;
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCount = document.getElementById("lbCount");
let lbPhotos = [];
let lbIndex = 0;

function loadPhoto(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
  });
}

async function setupGallery(card, cardIndex) {
  const folder = card.dataset.folder;
  const box = card.querySelector(".b-img");
  const photos = [];
  for (let n = 1; n <= MAX_PHOTOS; n++) {
    // works with .jpg, .jpeg, .png (small or capital letters)
    let found = null;
    for (const ext of ["jpg", "jpeg", "png", "JPG", "JPEG", "PNG"]) {
      const src = `images/${folder}/${n}.${ext}`;
      if (await loadPhoto(src)) { found = src; break; }
    }
    if (found) photos.push(found); else break;
  }
  if (photos.length === 0) return; // no photos yet: keep the placeholder

  // put all photos on top of each other – only the "active" one is visible
  const imgs = photos.map((src, i) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = card.querySelector("h3").textContent;
    if (i === 0) img.classList.add("active");
    box.prepend(img);
    return img;
  });
  box.classList.add("has-photos");

  // small dots at the bottom show which photo is visible
  let dots = [];
  if (photos.length > 1) {
    const count = document.createElement("span");
    count.className = "photo-count";
    count.textContent = `📷 ${photos.length}`;
    box.appendChild(count);

    const dotBox = document.createElement("div");
    dotBox.className = "slide-dots";
    dots = photos.map((_, i) => {
      const d = document.createElement("i");
      if (i === 0) d.classList.add("on");
      dotBox.appendChild(d);
      return d;
    });
    box.appendChild(dotBox);

    // slideshow: change photo every 3.5 seconds (cards start at different times)
    let current = 0;
    setTimeout(() => {
      setInterval(() => {
        imgs[current].classList.remove("active"); dots[current].classList.remove("on");
        current = (current + 1) % imgs.length;
        imgs[current].classList.add("active"); dots[current].classList.add("on");
      }, 3500);
    }, cardIndex * 900);
  }

  box.addEventListener("click", () => openLightbox(photos, 0));
}

function showPhoto() {
  lbImg.src = lbPhotos[lbIndex];
  lbCount.textContent = `${lbIndex + 1} / ${lbPhotos.length}`;
  const many = lbPhotos.length > 1;
  lightbox.querySelector(".lb-prev").style.display = many ? "" : "none";
  lightbox.querySelector(".lb-next").style.display = many ? "" : "none";
}
function openLightbox(photos, index) { lbPhotos = photos; lbIndex = index; showPhoto(); lightbox.classList.add("open"); }
function closeLightbox() { lightbox.classList.remove("open"); }
function step(d) { lbIndex = (lbIndex + d + lbPhotos.length) % lbPhotos.length; showPhoto(); }

lightbox.querySelector(".lb-close").addEventListener("click", closeLightbox);
lightbox.querySelector(".lb-prev").addEventListener("click", () => step(-1));
lightbox.querySelector(".lb-next").addEventListener("click", () => step(1));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});
document.querySelectorAll(".b-card[data-folder]").forEach((card, i) => setupGallery(card, i));

// Cards fly in one after another when you scroll to "Beyond Data"
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("show"); cardObserver.unobserve(e.target); } });
}, { threshold: 0.2 });
document.querySelectorAll(".b-card").forEach((card) => cardObserver.observe(card));

// ================= 6. NUMBERS COUNT UP =================
const counters = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target; counters.unobserve(el);
    const to = parseFloat(el.dataset.to), dec = parseInt(el.dataset.dec || 0);
    const start = performance.now(), dur = 1500;
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const val = to * (1 - Math.pow(1 - p, 3));
      let txt = val.toFixed(dec);
      if (el.dataset.sep) txt = Math.round(val).toLocaleString("en-US");
      el.textContent = txt;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}, { threshold: 0.5 });
document.querySelectorAll(".count").forEach((el) => counters.observe(el));

// ================= 7. DARK MODE (remembers the choice) =================
const themeBtn = document.getElementById("themeBtn");
function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeBtn.innerHTML = dark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
}
let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
setTheme(savedTheme === "dark");
themeBtn.addEventListener("click", () => setTheme(!document.body.classList.contains("dark")));

// ================= 8. CONTACT FORM =================
// Opens the visitor's email program with your address, a subject and their message.
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("fName").value.trim();
  const email = document.getElementById("fEmail").value.trim();
  const msg = document.getElementById("fMsg").value.trim();
  const subject = encodeURIComponent("Portfolio message from " + name);
  const body = encodeURIComponent(msg + "\n\n— " + name + " (" + email + ")");
  window.location.href = "mailto:harvinsaini99@gmail.com?subject=" + subject + "&body=" + body;
});

// ================= 9. YEAR IN FOOTER =================
document.getElementById("year").textContent = new Date().getFullYear();