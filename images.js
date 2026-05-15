/* ================================================================
   InAmigos Foundation — Images, Data & JavaScript
   File        : images.js
   Description : Single source of truth for ALL content & logic.
                 Edit this file to update images, text or features.
   Sections    :
     A  Site Logo
     B  About Section Image
     C  Events Data & Images
     D  Gallery Images
     E  Ticker Messages
     F  Impact Counter Data
     G  Projects Data
     ── Runtime: DOM Injection (populates HTML from data above)
     H  Navigation — scroll effect & active links
     I  Mobile Menu Toggle
     J  Scroll Fade-Up Animation
     K  Animated Impact Counters
     L  Event Category Filter
     M  Gallery Lightbox
     N  Toast Notification
     O  Volunteer Form Validation
     P  Keyboard Shortcuts
================================================================ */


/* ════════════════════════════════════════════════════════════
   SECTION A — SITE LOGO
   Source : inamigosfoundation.org.in
════════════════════════════════════════════════════════════ */
const LOGO = {
  src : "https://www.inamigosfoundation.org.in/public/storage/settings/174421468011.jpg",
  alt : "InAmigos Foundation Logo"
};


/* ════════════════════════════════════════════════════════════
   SECTION B — ABOUT SECTION IMAGE
   Primary  : Official gallery
   Fallback : Unsplash (royalty-free, no attribution required)
════════════════════════════════════════════════════════════ */
const ABOUT_IMAGE = {
  src      : "https://www.inamigosfoundation.org.in/public/storage/gallery/1743051485.jpg",
  alt      : "InAmigos Foundation volunteers at work",
  fallback : "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=600&q=80"
};


/* ════════════════════════════════════════════════════════════
   SECTION C — EVENTS DATA & IMAGES
   Source : inamigosfoundation.org.in/events
   Fields : title, date, category, categoryLabel,
            desc, img, fallbackBg, link
════════════════════════════════════════════════════════════ */
const EVENTS = [
  {
    title         : "World Water Day 2025",
    date          : "22 March 2025",
    category      : "community",
    categoryLabel : "Community",
    desc          : "Highlighting the importance of water conservation and collective action to ensure clean water for all communities across India.",
    img           : "https://www.inamigosfoundation.org.in/public/storage/events/1738238109.jpg",
    fallbackBg    : "linear-gradient(135deg, #0a3d62, #16a06b)",
    link          : "https://www.inamigosfoundation.org.in/event/world-water-day-2025"
  },
  {
    title         : "International Day of Happiness 2025",
    date          : "20 March 2025",
    category      : "community",
    categoryLabel : "Community",
    desc          : "Spreading joy, positivity, and well-being through engaging activities and inspiring discussions that uplift communities.",
    img           : "https://www.inamigosfoundation.org.in/public/storage/events/1738135259.jpeg",
    fallbackBg    : "linear-gradient(135deg, #2d4a3e, #f59e0b)",
    link          : "https://www.inamigosfoundation.org.in/event/international-day-of-happiness-2025"
  },
  {
    title         : "International Day of Women and Girls in Science 2025",
    date          : "11 February 2025",
    category      : "education",
    categoryLabel : "Education",
    desc          : "Celebrating women and girls breaking barriers in science, technology, and innovation across India.",
    img           : "https://www.inamigosfoundation.org.in/public/storage/events/1738134836.jpeg",
    fallbackBg    : "linear-gradient(135deg, #4a1942, #16a06b)",
    link          : "https://www.inamigosfoundation.org.in/event/international-day-women-girls-science-2025"
  }
];


/* ════════════════════════════════════════════════════════════
   SECTION D — GALLERY IMAGES
   Source   : inamigosfoundation.org.in/gallery
   Fallback : Unsplash (royalty-free)
════════════════════════════════════════════════════════════ */
const GALLERY = [
  {
    src      : "https://www.inamigosfoundation.org.in/public/storage/gallery/1743051485.jpg",
    alt      : "InAmigos activity — volunteers at community event",
    fallback : "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80"
  },
  {
    src      : "https://www.inamigosfoundation.org.in/public/storage/gallery/1743051466.jpg",
    alt      : "InAmigos activity — education programme",
    fallback : "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=400&q=80"
  },
  {
    src      : "https://www.inamigosfoundation.org.in/public/storage/gallery/1743051449.jpg",
    alt      : "InAmigos activity — food distribution drive",
    fallback : "https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=400&q=80"
  },
  {
    src      : "https://www.inamigosfoundation.org.in/public/storage/gallery/1743051438.jpg",
    alt      : "InAmigos activity — tree plantation drive",
    fallback : "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=400&q=80"
  }
];


/* ════════════════════════════════════════════════════════════
   SECTION E — TICKER MESSAGES
   Edit this array to change the scrolling announcement bar.
════════════════════════════════════════════════════════════ */
const TICKER_MESSAGES = [
  "🌱 Project Prakriti – 20,000+ saplings planted",
  "📚 Project BachpanSala – Digital literacy for underprivileged children",
  "🍽️ Project Sewa – 50,000+ meals distributed across India",
  "👩‍💼 Project Udaan – Women's financial independence & skill growth",
  "🐾 Project Jeev – 50+ stray animals fed daily by our volunteers",
  "🛠️ Project Vikas – 30,000+ interns trained in just 4 years"
];


/* ════════════════════════════════════════════════════════════
   SECTION F — IMPACT COUNTER DATA
   target : the final number the counter animates to
   suffix : appended after the number (e.g. "+", "K+")
   label  : text shown below the number
════════════════════════════════════════════════════════════ */
const IMPACT_STATS = [
  { target: 200, suffix: "+",  label: "Volunteers"      },
  { target: 28,  suffix: "",   label: "States"          },
  { target: 50,  suffix: "K+", label: "Beneficiaries"   },
  { target: 30,  suffix: "K+", label: "Interns Trained" },
  { target: 6,   suffix: "",   label: "Core Projects"   }
];


/* ════════════════════════════════════════════════════════════
   SECTION G — PROJECTS DATA
   emoji  : visual icon shown at top of card
   name   : project name
   desc   : description paragraph
   impact : short metric shown in green below description
   tag    : category label chip
════════════════════════════════════════════════════════════ */
const PROJECTS = [
  {
    emoji  : "📚",
    name   : "BachpanSala",
    desc   : "Bridging educational gaps by training underprivileged children in basic digital literacy, life skills, and school education support.",
    impact : "Thousands of children educated",
    tag    : "Education"
  },
  {
    emoji  : "🍽️",
    name   : "Sewa",
    desc   : "Distributing food and clothing to the underprivileged. Over 50,000+ meals and clothing delivered to those in need across India.",
    impact : "50,000+ meals distributed",
    tag    : "Food & Clothing"
  },
  {
    emoji  : "👩‍💼",
    name   : "Udaan",
    desc   : "Empowering women via self-help groups in rural areas — promoting financial independence, skill development, and menstrual hygiene awareness.",
    impact : "Rural women gaining independence",
    tag    : "Women Empowerment"
  },
  {
    emoji  : "🐾",
    name   : "Jeev",
    desc   : "Animal welfare through rescue, protection, and feeding drives — our volunteer network feeds 50+ stray animals daily.",
    impact : "50+ animals fed every day",
    tag    : "Animal Welfare"
  },
  {
    emoji  : "🌱",
    name   : "Prakriti",
    desc   : "Environmental conservation through planting 20,000+ saplings and supporting eco-friendly agriculture and sustainability campaigns.",
    impact : "20,000+ saplings planted",
    tag    : "Environment"
  },
  {
    emoji  : "🛠️",
    name   : "Vikas",
    desc   : "Facilitating employment through internships and skill development — 30,000+ interns trained in data, finance, digital marketing, social work and more.",
    impact : "30,000+ interns trained in 4 years",
    tag    : "Skill Development"
  }
];


/* ════════════════════════════════════════════════════════════
   ── RUNTIME: DOM INJECTION
   Reads all data above and builds the HTML elements
   after the page has finished loading.
════════════════════════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {

  /* ── Logo ─────────────────────────────────────────────── */
  const logoEl = document.getElementById("site-logo");
  if (logoEl) {
    logoEl.src     = LOGO.src;
    logoEl.alt     = LOGO.alt;
    logoEl.onerror = () => { logoEl.style.display = "none"; };
  }

  /* ── About image ──────────────────────────────────────── */
  const aboutImg = document.getElementById("about-img");
  if (aboutImg) {
    aboutImg.src     = ABOUT_IMAGE.src;
    aboutImg.alt     = ABOUT_IMAGE.alt;
    aboutImg.onerror = () => { aboutImg.src = ABOUT_IMAGE.fallback; };
  }

  /* ── Ticker ───────────────────────────────────────────── */
  const tickerEl = document.getElementById("tickerInner");
  if (tickerEl) {
    /* Duplicate messages so the animation loops seamlessly */
    const all = [...TICKER_MESSAGES, ...TICKER_MESSAGES];
    tickerEl.innerHTML = all.map(m => `<span>${m}</span>`).join("");
  }

  /* ── Projects grid ────────────────────────────────────── */
  const projectsGrid = document.getElementById("projectsGrid");
  if (projectsGrid) {
    projectsGrid.innerHTML = PROJECTS.map(p => `
      <div class="proj-card fade-up">
        <div class="proj-emoji">${p.emoji}</div>
        <div class="proj-name">${p.name}</div>
        <p class="proj-desc">${p.desc}</p>
        <div class="proj-impact">📈 ${p.impact}</div>
        <span class="proj-tag">${p.tag}</span>
      </div>`
    ).join("");
  }

  /* ── Impact counter cards ─────────────────────────────── */
  const impactGrid = document.getElementById("impactGrid");
  if (impactGrid) {
    impactGrid.innerHTML = IMPACT_STATS.map(s => `
      <div class="impact-card fade-up">
        <span class="impact-num">
          <span class="counter" data-target="${s.target}">0</span><span class="impact-suffix">${s.suffix}</span>
        </span>
        <span class="impact-label">${s.label}</span>
      </div>`
    ).join("");
    /* Attach observer to newly created counters */
    document.querySelectorAll(".counter").forEach(el => counterObserver.observe(el));
  }

  /* ── Events cards ─────────────────────────────────────── */
  const eventsGrid = document.getElementById("eventsGrid");
  if (eventsGrid) {
    eventsGrid.innerHTML = EVENTS.map(e => `
      <div class="event-card" data-cat="${e.category}">
        <div class="event-img-wrap" style="background:${e.fallbackBg}">
          <img src="${e.img}" alt="${e.title}" onerror="this.style.display='none'" />
          <span class="event-cat-badge">${e.categoryLabel}</span>
        </div>
        <div class="event-body">
          <p class="event-date-line">📅 ${e.date}</p>
          <h3 class="event-title">${e.title}</h3>
          <p class="event-desc">${e.desc}</p>
          <a href="${e.link}" target="_blank" class="event-link">Read More →</a>
        </div>
      </div>`
    ).join("");
  }

  /* ── Gallery items ────────────────────────────────────── */
  const galleryGrid = document.getElementById("galleryGrid");
  if (galleryGrid) {
    galleryGrid.innerHTML = GALLERY.map(g => `
      <div class="gallery-item fade-up" onclick="openLightbox('${g.src}', '${g.fallback}')">
        <img src="${g.src}" alt="${g.alt}" onerror="this.src='${g.fallback}'" />
        <div class="gallery-overlay">🔍</div>
      </div>`
    ).join("");
  }

  /* Re-observe all newly injected .fade-up elements */
  document.querySelectorAll(".fade-up").forEach(el => scrollObserver.observe(el));
});


/* ════════════════════════════════════════════════════════════
   SECTION H — NAVIGATION
   Shrinks nav on scroll; highlights active section link.
════════════════════════════════════════════════════════════ */
const mainNav = document.getElementById("mainNav");
const bttBtn  = document.getElementById("btt");

window.addEventListener("scroll", () => {
  mainNav.classList.toggle("scrolled", window.scrollY > 50);
  bttBtn.classList.toggle("show",      window.scrollY > 400);

  document.querySelectorAll(".nav-links a").forEach(a => {
    const href = a.getAttribute("href");
    if (!href.startsWith("#")) return;
    const section = document.querySelector(href);
    if (!section) return;
    const r = section.getBoundingClientRect();
    a.classList.toggle("active", r.top <= 100 && r.bottom > 100);
  });
});


/* ════════════════════════════════════════════════════════════
   SECTION I — MOBILE MENU TOGGLE
════════════════════════════════════════════════════════════ */
function toggleMenu() {
  document.getElementById("mobileMenu").classList.toggle("open");
  document.getElementById("hamburger").classList.toggle("open");
}


/* ════════════════════════════════════════════════════════════
   SECTION J — SCROLL FADE-UP ANIMATION
   Uses IntersectionObserver for performance.
════════════════════════════════════════════════════════════ */
const scrollObserver = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("visible");
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".fade-up").forEach(el => scrollObserver.observe(el));


/* ════════════════════════════════════════════════════════════
   SECTION K — ANIMATED IMPACT COUNTERS
   Animates numbers from 0 → target over ~1800ms.
════════════════════════════════════════════════════════════ */
const counterObserver = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (!e.isIntersecting || e.target.dataset.done) return;
      e.target.dataset.done = "1";
      const target   = +e.target.dataset.target;
      const duration = 1800;
      const step     = target / (duration / 16);
      let   current  = 0;
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        e.target.textContent = Math.floor(current);
        if (current >= target) clearInterval(timer);
      }, 16);
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll(".counter").forEach(el => counterObserver.observe(el));


/* ════════════════════════════════════════════════════════════
   SECTION L — EVENT CATEGORY FILTER
════════════════════════════════════════════════════════════ */
function filterEvents(category, clickedBtn) {
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  clickedBtn.classList.add("active");
  document.querySelectorAll(".event-card").forEach(card => {
    const match = category === "all" || card.dataset.cat === category;
    card.style.display = match ? "block" : "none";
  });
}


/* ════════════════════════════════════════════════════════════
   SECTION M — GALLERY LIGHTBOX
   Opens a full-screen viewer; closes on backdrop click.
════════════════════════════════════════════════════════════ */
function openLightbox(primarySrc, fallbackSrc) {
  const img    = document.getElementById("lb-img");
  img.src      = primarySrc;
  img.onerror  = () => { if (fallbackSrc) img.src = fallbackSrc; };
  document.getElementById("lightbox").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
  document.body.style.overflow = "";
}

document.getElementById("lightbox").addEventListener("click", e => {
  if (e.target === document.getElementById("lightbox")) closeLightbox();
});
document.querySelector(".lb-close").addEventListener("click", closeLightbox);


/* ════════════════════════════════════════════════════════════
   SECTION N — TOAST NOTIFICATION
════════════════════════════════════════════════════════════ */
function showToast(message, duration = 3500) {
  const toast   = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), duration);
}


/* ════════════════════════════════════════════════════════════
   SECTION O — VOLUNTEER FORM VALIDATION & SUBMISSION
════════════════════════════════════════════════════════════ */
function submitForm() {
  const name     = document.getElementById("vName").value.trim();
  const email    = document.getElementById("vEmail").value.trim();
  const interest = document.getElementById("vInterest").value;
  const msgEl    = document.getElementById("formMsg");

  /* Validation rules */
  if (!name || !email || !interest) {
    msgEl.className   = "form-msg error";
    msgEl.textContent = "⚠️ Please fill in your name, email, and area of interest.";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msgEl.className   = "form-msg error";
    msgEl.textContent = "⚠️ Please enter a valid email address.";
    return;
  }

  /* Success → redirect to official Google Form */
  msgEl.className   = "form-msg success";
  msgEl.textContent = `✅ Thank you, ${name}! Redirecting you to our official volunteer form…`;
  showToast("🎉 Welcome aboard, " + name + "!");
  setTimeout(() => window.open("https://forms.gle/AB4c1hLaDDmtrKGU7", "_blank"), 1200);
}


/* ════════════════════════════════════════════════════════════
   SECTION P — KEYBOARD SHORTCUTS
   Esc → close lightbox / mobile menu
════════════════════════════════════════════════════════════ */
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  closeLightbox();
  document.getElementById("mobileMenu").classList.remove("open");
  document.getElementById("hamburger").classList.remove("open");
});
