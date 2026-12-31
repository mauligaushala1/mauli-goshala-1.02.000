/* ═══════════════════════════════════════════════
   Mauli Go-Vardhan Goshala — script.js
═══════════════════════════════════════════════ */

// ──────────────────────────────────────────────
// DATA
// ──────────────────────────────────────────────
// ──────────────────────────────────────────────
// 📞 CONTACT NUMBERS — CHANGE THEM ONLY HERE
// Every WhatsApp button and Call button across the ENTIRE
// site (index.html + products.html) reads from these two
// lines. Change a number below, save, refresh the site —
// every button updates automatically. No need to touch
// index.html or products.html at all.
//
// Format: countrycode + number, no +, no spaces, no dashes.
// Example: 91 (India) + 9768859999 = '919768859999'
// ──────────────────────────────────────────────
const CONTACT = {
  main: '919768859999',       // Pradip Bhoir — main WhatsApp & Call number
  secondary: '918097524181'   // Secondary Call number (About & Contact sections)
};
const WA_NUMBER = CONTACT.main; // used by waLink() below — do not edit

// Turns '919768859999' into '+91 97688 59999' for display
function formatIndianNumber(num) {
  const cc = num.slice(0, 2);
  const local = num.slice(2);
  return `+${cc} ${local.slice(0, 5)} ${local.slice(5)}`;
}

// Applies CONTACT numbers to every phone/WhatsApp link on the page
function applyContactNumbers() {
  // 1) WhatsApp "Order"/"Buy"/"Book"/"Chat" links — each keeps its
  //    own pre-filled product message, only the number gets synced.
  document.querySelectorAll('a[href*="wa.me/"]').forEach(a => {
    a.href = a.href.replace(/wa\.me\/[0-9 ]+/, `wa.me/${CONTACT.main}`);
  });

  // 2) Call links — mark these in HTML with data-tel="main" or
  //    data-tel="secondary". The visible number (if wrapped in
  //    <span data-tel-text>) is updated too.
  document.querySelectorAll('[data-tel]').forEach(a => {
    const num = CONTACT[a.dataset.tel];
    if (!num) return;
    a.href = `tel:+${num}`;
    const textEl = a.querySelector('[data-tel-text]');
    if (textEl) textEl.textContent = formatIndianNumber(num);
  });
}

document.addEventListener('DOMContentLoaded', applyContactNumbers);

// ──────────────────────────────────────────────
// 💬 WHATSAPP MESSAGE TEMPLATES — CHANGE THE WORDING HERE
// Edit any message below and EVERY matching WhatsApp button
// across the whole site updates automatically.
//
// Placeholders get filled in automatically per button:
//   {product} → the product's name
//   {price}   → the product's price
//   {title}   → the seva/puja name (booking popup only)
// Leave the placeholders exactly as they are — just change
// the surrounding wording/tone as you like.
// ──────────────────────────────────────────────
const MESSAGES = {
  // Every product's "Buy / Order" button + the "Order on
  // WhatsApp" button inside the "Know More" popup
  productOrder:
`Namaste Manohar ji 🙏

I am interested in ordering:
*{product}*
Price: {price}

Please confirm availability and delivery details. Thank you!

नमस्कार मनोहर जी 🙏

मला हे ऑर्डर करायचे आहे:
*{product}*
किंमत: {price}

कृपया उपलब्धता आणि डिलिव्हरीची माहिती कळवा. धन्यवाद!`,

  // Nav bar "Order on WhatsApp" button (no specific product)
  general:
`Namaste, I would like to know more about Mauli Go-Vardhan Goshala products.

नमस्कार, मला माऊली गो-वर्धन गोशाळेच्या उत्पादनांबद्दल अधिक माहिती हवी आहे.`,

  // Products page nav bar "Order on WhatsApp" button
  navCta:
`Namaste, I would like to order from Mauli Go-Vardhan Goshala.

नमस्कार, मला माऊली गो-वर्धन गोशाळेतून ऑर्डर करायची आहे.`,

  // Contact section's large "Order on WhatsApp" button
  contactCta:
`Namaste Manohar ji, I am interested in ordering Mauli Go-Vardhan Goshala products. Please share the product list and details.

नमस्कार मनोहर जी, मला माऊली गो-वर्धन गोशाळेची उत्पादने ऑर्डर करायची आहेत. कृपया उत्पादनांची यादी आणि माहिती पाठवा.`,

  // Bottom-of-page "Bulk Order" button
  bulkOrder:
`Namaste Manohar ji, I would like to place a bulk order for Mauli Goshala products.

नमस्कार मनोहर जी, मला माऊली गोशाळेच्या उत्पादनांची मोठी (बल्क) ऑर्डर द्यायची आहे.`,

  // Floating "Enquire" button
  enquiry:
`Namaste Manohar ji 🙏
I would like to enquire about your products and services.

नमस्कार मनोहर जी 🙏
मला तुमच्या उत्पादनांबद्दल आणि सेवांबद्दल चौकशी करायची आहे.`,

  // Seva / Puja booking popup
  booking:
`Namaste Manohar ji 🙏

I would like to book:
*{title}*
Price: {price}

Please confirm the date, time and details. Thank you!

नमस्कार मनोहर जी 🙏

मला हे बुक करायचे आहे:
*{title}*
किंमत: {price}

कृपया तारीख, वेळ आणि इतर तपशील कळवा. धन्यवाद!`
};

// Fills {placeholders} in a message template with real values
function fillMessage(templateKey, data = {}) {
  const tpl = MESSAGES[templateKey];
  if (!tpl) return '';
  return tpl.replace(/\{(\w+)\}/g, (_, key) => data[key] ?? '');
}

// Rebuilds every tagged WhatsApp link's href from CONTACT + MESSAGES
function applyContactMessages() {
  document.querySelectorAll('a[data-wa-msg]').forEach(a => {
    const type = a.dataset.waMsg;
    const data = {
      product: a.dataset.product || '',
      price: a.dataset.price || '',
      title: a.dataset.title || ''
    };
    const msg = fillMessage(type, data);
    a.href = `https://wa.me/${CONTACT.main}?text=${encodeURIComponent(msg)}`;
  });
}

document.addEventListener('DOMContentLoaded', applyContactMessages);

const PRODUCTS = [
  {
    id: 1, featured: true,
    name: "Mauli Zero Chemical Milk",
    icon: "🥛",
    tag: "Dairy",
    price: "₹110 / litre",
    desc: "Freshest pure Desi cow milk — an intellectual booster for babies and comparable to mother's milk in nutrition.",
    benefits: ["100% chemical-free & natural", "Rich in A2 protein", "Boosts infant brain development", "Suitable for all age groups"],
    details: "Our zero-chemical milk comes directly from healthy, free-ranging Indian cows. No hormones, no preservatives, no adulterants. Every drop is tested for purity before delivery."
  },
  {
    id: 2, featured: true,
    name: "Butter Makkhan",
    icon: "🧈",
    tag: "Dairy",
    price: "₹2000 / kg",
    desc: "Traditional hand-churned white butter for cultivating a sattvic temperament. Deeply medicinal.",
    benefits: ["Hand-churned from cultured cream", "Cultivates sattvic energy", "Aids digestion and memory", "Pure, no added salt"],
    details: "Made using the ancient Vedic bilona method. The butter is carefully churned by hand from curd of pure Desi cow milk — a time-intensive process that preserves all prana."
  },
  {
    id: 4, featured: true,
    name: "Mauli Pure Ghee",
    icon: "✨",
    tag: "Bestseller",
    price: "₹750 / 250 gms",
    desc: "Prepared in vedic manner using the bilona method. Highly sattvic, medicinal, and deeply nourishing.",
    benefits: ["Bilona method — highest potency", "Enhances Ojas & immunity", "Ideal for cooking & rituals", "Pure golden colour & aroma"],
    details: "Our flagship ghee is slow-cooked over a wood fire from cultured Desi cow curd. Each batch carries the fragrance and golden hue only possible with truly pure ingredients."
  },
  {
    id: 3, featured: true,
    name: "Butter Milk / Chhach",
    icon: "🍶",
    tag: "Dairy",
    price: "₹25 / litre",
    desc: "Light and refreshing traditional chaas. Excellent for food digestion and cooling the body naturally.",
    benefits: ["Natural digestive aid", "Cools body heat", "Rich in probiotics", "Ideal in summer"],
    details: "Prepared fresh from pure Desi cow curd, this chhach is a time-honoured drink mentioned in Ayurveda for its digestive and cooling properties."
  },
  {
    id: 19, featured: true,
    name: "Mauli Gomay Soap",
    icon: "🧼",
    tag: "Skin Care",
    price: "₹40",
    desc: "Gobar-based herbal soap for daily bathing and relief from common skin diseases. Gentle and natural.",
    benefits: ["Contains Panchgavya ingredients", "Heals skin disorders", "Anti-bacterial naturally", "Gentle on all skin types"],
    details: "Made with cow dung (gobar), herbal extracts, and natural essential oils. Free from synthetic detergents or SLS. Leaves skin soft and protected."
  },
  {
    id: 18, featured: true,
    name: "Mauli Nasya Ghrut",
    icon: "💧",
    tag: "Wellness",
    price: "₹120",
    desc: "Panchgavya ghee for nasal administration. Useful for Sinus, Migraine, Snoring and related issues.",
    benefits: ["Relieves chronic sinusitis", "Reduces migraine frequency", "Helps stop snoring", "Nourishes nasal passage"],
    details: "Ancient Nasya therapy uses medicated ghee instilled in the nose to cleanse the head channels. This preparation follows classical Ayurvedic formulas using Desi cow ghee and therapeutic herbs."
  }
];



// GALLERY_DATA is now built automatically from the gallery grid
// in index.html — see buildGalleryData() below. No separate list
// to maintain, so the lightbox always matches your thumbnails.

// ──────────────────────────────────────────────
// NAVBAR SCROLL
// ──────────────────────────────────────────────
const navbar = document.getElementById('navbar');
if (navbar) {
  // Always start with dark navbar for video bg
  navbar.classList.add('scrolled');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.add('scrolled');
  });
}

// ──────────────────────────────────────────────
// HAMBURGER
// ──────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
if (hamburger && navLinks) {
  const setMenu = open => {
    navLinks.classList.toggle('mobile-open', open);
    hamburger.classList.toggle('is-open', open);
    hamburger.setAttribute('aria-expanded', open);
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  hamburger.addEventListener('click', () => setMenu(!navLinks.classList.contains('mobile-open')));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  // Close on tapping outside or pressing Esc
  document.addEventListener('click', e => {
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
}

// ──────────────────────────────────────────────
// BUILD WA LINK
// ──────────────────────────────────────────────
function waLink(productName, price) {
  const msg = encodeURIComponent(
    fillMessage('productOrder', { product: productName, price: price })
  );
  return `https://wa.me/${WA_NUMBER}?text=${msg}`;
}

// ──────────────────────────────────────────────
// RENDER FEATURED PRODUCTS (index.html)
// ──────────────────────────────────────────────
const featuredGrid = document.getElementById('featuredProducts');
if (featuredGrid) {
  PRODUCTS.filter(p => p.featured).forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-card-tag">${p.tag}</div>
      <div class="product-icon-wrap">${p.icon}</div>
      <div class="product-body">
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
      </div>
      <div class="product-footer">
        <span class="product-price">${p.price}</span>
        <div class="product-actions">
          <button class="btn btn-outline-saffron know-more-btn" data-id="${p.id}">Know More</button>
          <a href="${waLink(p.name, p.price)}" target="_blank" class="btn btn-wa">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Buy
          </a>
        </div>
      </div>
    `;
    featuredGrid.appendChild(card);
  });

  // Know More buttons → modal
  document.querySelectorAll('.know-more-btn').forEach(btn => {
    btn.addEventListener('click', () => openModal(parseInt(btn.dataset.id)));
  });
}

// ──────────────────────────────────────────────
// ALL PRODUCTS — cards are hardcoded in HTML.
// Filter buttons show/hide cards via data-tag.
// ──────────────────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const tag = btn.dataset.tag;
    document.querySelectorAll('#allProductsGrid .product-card').forEach(card => {
      if (tag === 'all' || card.dataset.tag === tag) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ──────────────────────────────────────────────
// PRODUCT DETAIL MODAL (index.html – full data)
// ──────────────────────────────────────────────
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose    = document.getElementById('modalClose');
const modalBody     = document.getElementById('modalBody');

// ──────────────────────────────────────────────
// VIDEO HELPERS — turns a plain URL into an embeddable player
// Accepts: YouTube links (any format), or a direct video file
// URL (.mp4/.webm/.ogg hosted anywhere, e.g. your own server,
// Google Drive direct link, Cloudinary, etc.)
// ──────────────────────────────────────────────
function getYouTubeId(url) {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

function buildVideoEmbed(video) {
  if (!video) return '';
  const ytId = getYouTubeId(video);
  if (ytId) {
    return `
      <div class="modal-video-wrap">
        <iframe
          src="https://www.youtube.com/embed/${ytId}"
          title="Product video"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen>
        </iframe>
      </div>`;
  }
  // Direct video file (mp4/webm/ogg)
  return `
    <div class="modal-video-wrap">
      <video controls preload="metadata" playsinline>
        <source src="${video}">
        Your browser does not support the video tag.
      </video>
    </div>`;
}

function openModal(name, tag, price, desc, icon, video = '') {
  if (!modalBody) return;
  modalBody.innerHTML = `
    <div class="modal-icon">${icon}</div>
    <div class="modal-tag">${tag}</div>
    <h2 class="modal-title">${name}</h2>
    <p class="modal-desc">${desc}</p>
    ${video ? `
    <div class="modal-video-section">
      <h4>🎬 Product Video</h4>
      ${buildVideoEmbed(video)}
    </div>` : ''}
    <div class="modal-benefits">
      <h4>Usage &amp; Info</h4>
      <ul>
        <li>100% natural, made from pure Indian cow products</li>
        <li>No chemicals, no synthetic additives</li>
        <li>Prepared as per traditional Panchgavya methods</li>
        <li>Call us for detailed dosage &amp; usage guidance</li>
      </ul>
    </div>
    <div class="modal-price-row">
      <span class="modal-price">${price}</span>
    </div>
    <div class="modal-actions">
      <a href="${waLink(name, price)}" target="_blank" class="btn btn-wa">
        🟢 Order on WhatsApp
      </a>
      <a href="tel:+${CONTACT.main}" class="btn btn-outline-saffron">
        📞 Call to Enquire
      </a>
    </div>
  `;
  modalBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}


if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}
if (modalBackdrop) {
  modalBackdrop.addEventListener('click', e => {
    if (e.target === modalBackdrop) closeModal();
  });
}

function closeModal() {
  if (modalBackdrop) modalBackdrop.classList.remove('open');
  document.body.style.overflow = '';
  // Stop any playing video/iframe so audio doesn't keep running in background
  if (modalBody) {
    const vid = modalBody.querySelector('video');
    if (vid) vid.pause();
    const iframe = modalBody.querySelector('iframe');
    if (iframe) iframe.src = iframe.src; // reload = stops YouTube playback
  }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); closeLightbox(); }
});

// ──────────────────────────────────────────────
// GALLERY LIGHTBOX
// ──────────────────────────────────────────────
const lightbox  = document.getElementById('lightbox');
const lbImg     = document.getElementById('lbImg');
const lbCaption = document.getElementById('lbCaption');
const lbClose   = document.getElementById('lbClose');
const lbPrev    = document.getElementById('lbPrev');
const lbNext    = document.getElementById('lbNext');
let lbIndex = 0;

// Reads the full-size image + caption straight from each .g-item
// in the gallery grid, so the popup always matches the thumbnail
// you clicked — change the image or caption in index.html only.
function buildGalleryData() {
  return Array.from(document.querySelectorAll('.g-item')).map(item => ({
    src: item.querySelector('img')?.src || '',
    caption: item.querySelector('.g-overlay span')?.textContent || ''
  }));
}
const GALLERY_DATA = buildGalleryData();

document.querySelectorAll('.g-item').forEach(item => {
  item.addEventListener('click', () => {
    lbIndex = parseInt(item.dataset.idx);
    showLb(lbIndex);
  });
});

function showLb(i) {
  if (!lightbox || !GALLERY_DATA[i]) return;
  lbImg.src = GALLERY_DATA[i].src;
  lbCaption.textContent = GALLERY_DATA[i].caption;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (lightbox) lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

if (lbClose) lbClose.addEventListener('click', closeLightbox);
if (lbPrev)  lbPrev.addEventListener('click', () => { lbIndex = (lbIndex - 1 + GALLERY_DATA.length) % GALLERY_DATA.length; showLb(lbIndex); });
if (lbNext)  lbNext.addEventListener('click', () => { lbIndex = (lbIndex + 1) % GALLERY_DATA.length; showLb(lbIndex); });

// ──────────────────────────────────────────────
// NEWS MEDIA — just paste a link, sizing is automatic
// Inside a box's .news-card-media, each photo/video is a plain
//   <div class="news-media-tile"><img src="LINK" alt="…" /></div>
// No manual size classes needed:
//   • 1 tile in a box  → fills the whole box (hero style)
//   • 2–6 tiles in a box → automatically arranged into a bento
//     mosaic, biggest tile first
// And LINK can be a normal image URL OR a YouTube link (any
// youtube.com/watch, youtu.be, embed or /shorts/ link) — a
// YouTube link is automatically turned into a real, working
// video player in that same spot. Mixing photos and videos in
// the same box works too, in any order. Any tile-full/
// tile-large/tile-wide/tile-tall class already on a tile is
// ignored and recalculated automatically, so it's safe to
// leave old classes in place or add tiles without any class.
// ──────────────────────────────────────────────
(function initNewsMedia() {
  // How tiles are sized based on how many are in one box.
  // '' means a plain small tile (1 col × 1 row).
  const LAYOUTS = {
    1: ['tile-full'],
    2: ['tile-large', 'tile-large'],
    3: ['tile-large', 'tile-wide', 'tile-wide'],
    4: ['tile-large', 'tile-wide', '', ''],
    5: ['tile-large', '', '', '', ''],
    6: ['tile-wide', 'tile-wide', '', '', '', '']
  };

  function youtubeId(url) {
    const patterns = [
      /youtu\.be\/([A-Za-z0-9_-]{6,})/,
      /youtube\.com\/watch\?v=([A-Za-z0-9_-]{6,})/,
      /youtube\.com\/embed\/([A-Za-z0-9_-]{6,})/,
      /youtube\.com\/shorts\/([A-Za-z0-9_-]{6,})/
    ];
    for (const re of patterns) {
      const m = (url || '').match(re);
      if (m) return m[1];
    }
    return null;
  }

  document.querySelectorAll('.news-card-media').forEach(box => {
    const tiles = Array.from(box.querySelectorAll('.news-media-tile'));
    const layout = LAYOUTS[tiles.length] || tiles.map(() => '');

    tiles.forEach((tile, i) => {
      tile.classList.remove('tile-full', 'tile-large', 'tile-wide', 'tile-tall');
      if (layout[i]) tile.classList.add(layout[i]);

      const img = tile.querySelector('img');
      if (!img) return; // already converted (e.g. on repeat init), skip
      const id = youtubeId(img.getAttribute('src'));
      if (id) {
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube.com/embed/${id}`;
        iframe.title = img.getAttribute('alt') || 'YouTube video';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        tile.innerHTML = '';
        tile.appendChild(iframe);
      }
    });
  });
})();

// ──────────────────────────────────────────────
// NEWS & OUR JOURNEY — tabs with a horizontal row per tab
// Clicking a tab shows that tab's panel (and hides the rest).
// Each panel has its own row of cards with its own pair of
// arrows, so scrolling one tab's row never affects another.
// ──────────────────────────────────────────────
(function initNewsTabs() {
  const tabs   = Array.from(document.querySelectorAll('.news-tab'));
  const panels = Array.from(document.querySelectorAll('.news-panel'));
  if (!tabs.length || !panels.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.tab;
      tabs.forEach(t => t.classList.toggle('active', t === tab));
      panels.forEach(p => p.classList.toggle('active', p.dataset.tab === id));
    });
  });

  // Wire up the left/right arrows for every panel's row — works no
  // matter how many tabs or cards get added later. This finds
  // whichever box is closest to centre and scrolls exactly to the
  // next/previous box's real position (rather than guessing by a
  // fixed pixel width, which is what caused the arrows to get
  // "stuck" if a box's actual rendered width ever drifted even
  // slightly from row.clientWidth — e.g. from a scrollbar, a
  // missing image collapsing a box's size, or rounding).
  document.querySelectorAll('.news-row-wrap').forEach(wrap => {
    const row  = wrap.querySelector('.news-row');
    const prev = wrap.querySelector('[data-scroll="prev"]');
    const next = wrap.querySelector('[data-scroll="next"]');
    if (!row) return;

    function currentIndex() {
      const cards = Array.from(row.children);
      let closest = 0, closestDist = Infinity;
      cards.forEach((card, i) => {
        const dist = Math.abs(card.offsetLeft - row.scrollLeft);
        if (dist < closestDist) { closestDist = dist; closest = i; }
      });
      return closest;
    }
    function goTo(i) {
      const cards = Array.from(row.children);
      const idx = Math.max(0, Math.min(i, cards.length - 1));
      row.scrollTo({ left: cards[idx].offsetLeft, behavior: 'smooth' });
    }

    if (prev) prev.addEventListener('click', () => goTo(currentIndex() - 1));
    if (next) next.addEventListener('click', () => goTo(currentIndex() + 1));
  });
})();

// ──────────────────────────────────────────────
// SCROLL REVEAL (simple intersection observer)
// ──────────────────────────────────────────────
const revealTargets = document.querySelectorAll(
  '.product-card, .about-grid, .locate-grid, .g-item, .trust-item, .section-header'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

// ──────────────────────────────────────────────
// SMOOTH ACTIVE NAV LINK
// ──────────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinkEls.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ──────────────────────────────────────────────
// HERO MUTE / UNMUTE via YouTube iframe postMessage
// ──────────────────────────────────────────────
(function () {
  const muteBtn     = document.getElementById('muteToggleBtn');
  const iconMuted   = document.getElementById('iconMuted');
  const iconUnmuted = document.getElementById('iconUnmuted');
  const videoFrame  = document.getElementById('heroVideo');
  let isMuted = true;

  function sendYTCommand(cmd) {
    if (!videoFrame) return;
    videoFrame.contentWindow.postMessage(
      JSON.stringify({ event: 'command', func: cmd, args: [] }),
      '*'
    );
  }

  if (muteBtn && videoFrame) {
    muteBtn.addEventListener('click', () => {
      if (isMuted) {
        sendYTCommand('unMute');
        if (iconMuted)   iconMuted.style.display   = 'none';
        if (iconUnmuted) iconUnmuted.style.display = 'block';
        muteBtn.setAttribute('title', 'Mute video');
        isMuted = false;
      } else {
        sendYTCommand('mute');
        if (iconMuted)   iconMuted.style.display   = 'block';
        if (iconUnmuted) iconUnmuted.style.display = 'none';
        muteBtn.setAttribute('title', 'Unmute video');
        isMuted = true;
      }
    });
  }
})();

// ──────────────────────────────────────────────
// BOOKING MODAL
// ──────────────────────────────────────────────
const bookingBackdrop   = document.getElementById('bookingBackdrop');
const bookingModalClose = document.getElementById('bookingModalClose');
const bookingModalBody  = document.getElementById('bookingModalBody');

function openBookingModal(title, icon, desc, price) {
  if (!bookingModalBody) return;
  const waMsg = encodeURIComponent(
    fillMessage('booking', { title: title, price: price })
  );
  bookingModalBody.innerHTML = `
    <div class="modal-icon">${icon}</div>
    <div class="modal-tag">Sacred Seva</div>
    <h2 class="modal-title">${title}</h2>
    <p class="modal-desc">${desc}</p>
    <div class="booking-seva-options">
      <div class="seva-option">Starting price <span>${price}</span></div>
      <div class="seva-option">Location <span>Narivali, Thane</span></div>
      <div class="seva-option">Booking via <span>WhatsApp / Call</span></div>
    </div>
    <div class="modal-actions">
      <a href="https://wa.me/${CONTACT.main}?text=${waMsg}" target="_blank" class="btn btn-wa">
        🟢 Book on WhatsApp
      </a>
      <a href="tel:+${CONTACT.main}" class="btn btn-outline-saffron">
        📞 Call to Book
      </a>
    </div>
  `;
  bookingBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

if (bookingModalClose) {
  bookingModalClose.addEventListener('click', () => {
    bookingBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  });
}
if (bookingBackdrop) {
  bookingBackdrop.addEventListener('click', e => {
    if (e.target === bookingBackdrop) {
      bookingBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

// ──────────────────────────────────────────────
// 🐄 SCROLL COW & KRISHNA — both are visible on screen
// from the moment the page loads. As the whole site is
// scrolled, the cow walks from the left edge toward
// Krishna's actual on-screen position (measured live, so
// it's always accurate on any screen size). They only
// visually meet once the user reaches the true bottom
// of the entire website (100% scrolled).
// ──────────────────────────────────────────────
(function () {
  const cow = document.getElementById('scrollCow');
  const krishna = document.getElementById('scrollKrishna');
  const caption = document.getElementById('krishnaCaption');
  if (!cow || !krishna) return;

  function updateCowPosition() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

    // Walk toward Krishna's real on-screen left edge
    const krishnaLeft = krishna.getBoundingClientRect().left;
    cow.style.left = `${percent * krishnaLeft}px`;

    // Only "arrive" at the true bottom of the whole page
    const arrived = percent >= 0.995;
    cow.classList.toggle('arrived', arrived);
    krishna.classList.toggle('cow-arrived', arrived);
    if (caption) caption.textContent = arrived
      ? 'Gau Mata Has Come Home 💛🙏'
      : 'Where Krishna Awaits';
  }

  window.addEventListener('scroll', updateCowPosition, { passive: true });
  window.addEventListener('resize', updateCowPosition);
  updateCowPosition();
})();

/* ══════════════ CART: add products, send one WhatsApp order ══════════════ */
(function () {
  const KEY = 'mauliCart';
  let cart = [];
  try { cart = (JSON.parse(localStorage.getItem(KEY)) || []).filter(i => i && i.name && i.qty > 0); } catch (e) {}

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function btn(cls, text, onClick) {
    const b = el('button', cls, text);
    b.type = 'button';
    b.addEventListener('click', onClick);
    return b;
  }
  // Total is shown only when every price is a single amount like "₹750 / 250 gms"
  function total() {
    let sum = 0;
    for (const i of cart) {
      const m = i.price.match(/₹/g);
      if (!m || m.length !== 1) return null;
      sum += parseFloat(i.price.replace(/[^\d./]/g, '').split('/')[0]) * i.qty;
    }
    return sum;
  }
  function message() {
    const list = cart.map((i, n) => `${n + 1}. *${i.name}* (${i.price}) x ${i.qty}`).join('\n');
    const t = total();
    return `Namaste Manohar ji 🙏\n\nI would like to order:\n${list}` +
      (t === null ? '' : `\n\nEstimated total: ₹${t}`) +
      `\n\nPlease confirm availability and delivery details. Thank you!` +
      `\n\nनमस्कार मनोहर जी 🙏\n\nमला हे ऑर्डर करायचे आहे:\n${list}` +
      (t === null ? '' : `\n\nअंदाजे एकूण: ₹${t}`) +
      `\n\nकृपया उपलब्धता आणि डिलिव्हरीची माहिती कळवा. धन्यवाद!`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('.product-actions a[data-wa-msg="productOrder"]');

    const shade = el('div', 'cart-shade');
    const panel = el('aside', 'cart-panel');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Your cart');
    const head = el('div', 'cart-head');
    const closeBtn = btn('cart-close', '✕', () => toggle(false));
    closeBtn.setAttribute('aria-label', 'Close cart');
    head.append(el('h3', '', 'Your cart'), closeBtn);
    const list = el('div', 'cart-list');
    const foot = el('div', 'cart-foot');
    const sum = el('p', 'cart-total');
    const send = el('a', 'cart-send', 'Order on WhatsApp');
    send.target = '_blank';
    send.rel = 'noopener';
    const clear = btn('cart-clear', 'Empty cart', () => { cart = []; render(); });
    foot.append(sum, send, clear);
    panel.append(head, list, foot);

    const badge = el('span', 'cart-badge');
    const open = btn('cart-open', '🛒', () => toggle(true));
    open.setAttribute('aria-label', 'Open cart');
    open.append(badge);
    document.body.append(shade, panel);
    // Top right of the menu bar, like shopping websites
    const bar = document.querySelector('.nav-inner');
    if (bar) bar.insertBefore(open, bar.querySelector('.hamburger'));
    else document.body.append(open);

    function toggle(show) {
      panel.classList.toggle('show', show);
      shade.classList.toggle('show', show);
      if (show) closeBtn.focus(); else open.focus();
    }
    shade.addEventListener('click', () => toggle(false));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && panel.classList.contains('show')) toggle(false);
    });

    function change(item, by) {
      item.qty += by;
      cart = cart.filter(i => i.qty > 0);
      render();
    }
    function render() {
      try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
      list.replaceChildren(...cart.map(item => {
        const row = el('div', 'cart-item');
        const info = el('div');
        info.append(el('strong', '', item.name), el('span', '', item.price));
        const qty = el('div', 'cart-qty');
        const less = btn('', '−', () => change(item, -1));
        const more = btn('', '+', () => change(item, 1));
        less.setAttribute('aria-label', 'Remove one ' + item.name);
        more.setAttribute('aria-label', 'Add one ' + item.name);
        qty.append(less, el('b', '', item.qty), more);
        row.append(info, qty);
        return row;
      }));
      if (!cart.length) list.append(el('p', 'cart-empty', 'Your cart is empty. Tap “Add to Cart” on any product.'));
      badge.textContent = cart.reduce((n, i) => n + i.qty, 0);
      foot.hidden = !cart.length;
      const t = total();
      sum.textContent = t === null ? 'Total will be confirmed on WhatsApp' : 'Estimated total: ₹' + t;
      send.href = `https://wa.me/${CONTACT.main}?text=${encodeURIComponent(message())}`;
    }

    links.forEach(link => {
      const { product: name, price } = link.dataset;
      const add = btn('cart-add', '🛒 Add to Cart', () => {
        const found = cart.find(i => i.name === name && i.price === price);
        if (found) found.qty++; else cart.push({ name, price, qty: 1 });
        render();
        add.textContent = '✓ Added';
        setTimeout(() => { add.textContent = '🛒 Add to Cart'; }, 1200);
      });
      link.parentElement.append(add);
    });
    render();
  });
})();

/* ══════════════ BRIDGE to the main company website ══════════════ */
document.addEventListener('DOMContentLoaded', () => {
  const footer = document.querySelector('footer');
  if (!footer) return;
  const box = document.createElement('section');
  box.className = 'bridge';
  box.innerHTML = `
    <div class="bridge-names">
      <strong>Mauli Go-Vardhan Goshala</strong>
      <span class="bridge-line">सेवा आणि विकास</span>
      <div class="bridge-company"><img src="jayganesh-logo.png" alt="Jay Ganesh logo"><strong>Jayganesh Manohar Private Limited</strong></div>
    </div>
    <p>An initiative of Jayganesh Manohar Private Limited. From engineering and agriculture to Gau Seva.</p>
    <p lang="mr">आमच्या मुख्य कंपनीला भेट द्या</p>
    <a href="https://www.jayganeshgroup.com/" target="_blank" rel="noopener">Visit Jayganesh Manohar Pvt. Ltd.</a>`;
  footer.before(box);
});

/* ══════════════ Menu bar: current section, scroll line, logo backup ══════════════ */
document.addEventListener('DOMContentLoaded', () => {
  const inner = document.querySelector('.nav-inner');
  if (!inner) return;
  const links = [...document.querySelectorAll('.nav-links a')];
  const line = document.createElement('span');
  line.className = 'nav-progress';
  inner.append(line);

  const logo = inner.querySelector('.nav-brand img');
  if (logo) {
    const backup = () => {
      const s = document.createElement('span');
      s.className = 'logo-backup';
      s.textContent = '🐄';
      logo.replaceWith(s);
    };
    if (logo.complete && !logo.naturalWidth) backup();
    else logo.addEventListener('error', backup, { once: true });
  }

  const page = location.pathname.split('/').pop() || 'index.html';
  function update() {
    const max = document.documentElement.scrollHeight - innerHeight;
    line.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
    let current = null, best = -Infinity;
    links.forEach(a => {
      const url = new URL(a.href, location.href);
      const file = url.pathname.split('/').pop() || 'index.html';
      if (file !== page) return;
      if (!url.hash) { if (!current) current = a; return; }
      const target = document.getElementById(url.hash.slice(1));
      if (!target) return;
      const top = target.getBoundingClientRect().top;
      if (top <= 160 && top > best) { best = top; current = a; }
    });
    links.forEach(a => a.classList.toggle('current', a === current));
  }
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
});

/* ══════════════ Language switch: English / मराठी / हिन्दी ══════════════
   Each line: English | Marathi | Hindi. Add lines here to translate more. */
document.addEventListener('DOMContentLoaded', () => {
  const rows = `Home|मुख्यपृष्ठ|होम
About|आमच्याबद्दल|हमारे बारे में
Products|उत्पादने|उत्पाद
Gallery|छायाचित्रे|तस्वीरें
News|बातम्या|समाचार
Book Seva|सेवा बुक करा|सेवा बुक करें
Visit Us|भेट द्या|यहाँ आएँ
Contact|संपर्क|संपर्क
Order on WhatsApp|WhatsApp वर ऑर्डर करा|WhatsApp पर ऑर्डर करें
Watch on YouTube|YouTube वर पहा|YouTube पर देखें
Explore Products|उत्पादने पहा|उत्पाद देखें
Our Story|आमची कहाणी|हमारी कहानी
Scroll|खाली पहा|नीचे देखें
Pure Desi Cow|शुद्ध देशी गाय|शुद्ध देसी गाय
Authentic Products|अस्सल उत्पादने|असली उत्पाद
Vedic|वैदिक|वैदिक
Methods Only|पद्धतीच|पद्धति ही
Zero|शून्य|शून्य
Chemicals|रसायने|रसायन
Established with Devotion|भक्तिभावाने स्थापना|भक्ति भाव से स्थापना
Panchgavya Gifts|पंचगव्याची देणगी|पंचगव्य के उपहार
Our Finest Products|आमची उत्तम उत्पादने|हमारे बेहतरीन उत्पाद
Buy on WhatsApp|WhatsApp वर खरेदी करा|WhatsApp पर खरीदें
Know More|अधिक जाणा|और जानें
Dairy|दुग्धजन्य पदार्थ|डेयरी
Skin Care|त्वचेची निगा|त्वचा की देखभाल
Wellness|आरोग्य|स्वास्थ्य
Bestseller|सर्वाधिक पसंती|सबसे लोकप्रिय
Buy|खरेदी करा|खरीदें
Order|ऑर्डर करा|ऑर्डर करें
View All 23 Products|सर्व २३ उत्पादने पहा|सभी २३ उत्पाद देखें
Life at the Goshala|गोशाळेतील जीवन|गोशाला का जीवन
A Glimpse Inside|आतील एक झलक|अंदर की एक झलक
Sacred Cows|पवित्र गोमाता|पवित्र गौमाता
Cow Seva|गोसेवा|गौ सेवा
Morning Puja|सकाळची पूजा|सुबह की पूजा
Green Pastures|हिरवी कुरणे|हरे चरागाह
From the Goshala|गोशाळेतून|गोशाला से
News & Our Journey|बातम्या आणि आमचा प्रवास|समाचार और हमारी यात्रा
Tree Plantation|वृक्षारोपण|वृक्षारोपण
Find Us|आम्हाला शोधा|हमें खोजें
Visit the Goshala|गोशाळेला भेट द्या|गोशाला आएँ
Address|पत्ता|पता
Email|ईमेल|ईमेल
Visiting Hours|भेटीची वेळ|मिलने का समय
Open in Google Maps|Google Maps मध्ये उघडा|Google Maps में खोलें
Get in Touch|संपर्क साधा|संपर्क करें
Order Pure Panchgavya Products|शुद्ध पंचगव्य उत्पादने मागवा|शुद्ध पंचगव्य उत्पाद मँगाएँ
Directly on WhatsApp|थेट WhatsApp वर|सीधे WhatsApp पर
Email Us Instead|किंवा ईमेल करा|या ईमेल करें
What People Say|लोक काय म्हणतात|लोग क्या कहते हैं
Happy Families, Healthy Lives|आनंदी कुटुंबे, निरोगी जीवन|खुश परिवार, स्वस्थ जीवन
Sacred Seva|पवित्र सेवा|पवित्र सेवा
Book a Puja or Goshala Seva|पूजा किंवा गोशाळा सेवा बुक करा|पूजा या गोशाला सेवा बुक करें
Gau Puja|गोपूजा|गौ पूजा
Book Now|आता बुक करा|अभी बुक करें
Goshala Visit|गोशाळा भेट|गोशाला दर्शन
Free Entry|मोफत प्रवेश|निःशुल्क प्रवेश
Birthday Seva|वाढदिवस सेवा|जन्मदिन सेवा
Fodder Donation|चारा दान|चारा दान
Donate Now|आता दान करा|अभी दान करें
Call|कॉल करा|कॉल करें
Add to Cart|कार्टमध्ये टाका|कार्ट में डालें
Added|टाकले|जोड़ दिया
Your cart|तुमची कार्ट|आपकी कार्ट
Empty cart|कार्ट रिकामी करा|कार्ट खाली करें
Total will be confirmed on WhatsApp|एकूण रक्कम WhatsApp वर कळवली जाईल|कुल राशि WhatsApp पर बताई जाएगी
Visit Jayganesh Manohar Pvt. Ltd.|जयगणेश मनोहर प्रा. लि. ला भेट द्या|जयगणेश मनोहर प्रा. लि. देखें
Mauli Go-Vardhan|माऊली गो-वर्धन|माउली गो-वर्धन
Goshala|गोशाळा|गोशाला
Narivali · Wakalan · Thane — Pure Indian Cow Products rooted in Vedic tradition|नारिवली · वाकळण · ठाणे — वैदिक परंपरेतील शुद्ध भारतीय गो-उत्पादने|नारिवली · वाकलण · ठाणे — वैदिक परंपरा के शुद्ध भारतीय गौ-उत्पाद
Serving the Sacred Indian Cow & Humanity|पवित्र भारतीय गोमाता आणि मानवतेची सेवा|पवित्र भारतीय गौमाता और मानवता की सेवा
Mauli Go-Vardhan Goshala, nestled in the serene village of Narivali near Thane, was founded with one sacred purpose — to protect, nurture, and celebrate the divine Indian cow.|ठाण्याजवळील नारिवली या शांत गावातील माऊली गो-वर्धन गोशाळेची स्थापना एकाच पवित्र उद्देशाने झाली — भारतीय गोमातेचे रक्षण, संगोपन आणि सन्मान.|ठाणे के पास शांत गाँव नारिवली में बसी माउली गो-वर्धन गोशाला की स्थापना एक ही पवित्र उद्देश्य से हुई — भारतीय गौमाता की रक्षा, पालन और सम्मान.
We follow ancient Panchgavya traditions to craft products from cow milk, ghee, gomutra, gobar, and curd — five sacred gifts that have healed and nourished Indian families for millennia.|प्राचीन पंचगव्य परंपरेनुसार आम्ही गाईचे दूध, तूप, गोमूत्र, शेण आणि दही यांपासून उत्पादने बनवतो. या पाच पवित्र देणग्यांनी हजारो वर्षे भारतीय कुटुंबांचे पोषण केले आहे.|प्राचीन पंचगव्य परंपरा के अनुसार हम गाय के दूध, घी, गोमूत्र, गोबर और दही से उत्पाद बनाते हैं। इन पाँच पवित्र उपहारों ने हज़ारों वर्षों से भारतीय परिवारों का पोषण किया है।
Every product leaving our Goshala is made with reverence, free from chemicals, and charged with the positive energy of healthy, lovingly-tended Desi cows.|आमच्या गोशाळेतील प्रत्येक उत्पादन श्रद्धेने, रसायनांशिवाय आणि प्रेमाने सांभाळलेल्या निरोगी देशी गाईंच्या सकारात्मक ऊर्जेसह तयार होते.|हमारी गोशाला का हर उत्पाद श्रद्धा से, बिना रसायन के और प्रेम से पाली गई स्वस्थ देसी गायों की सकारात्मक ऊर्जा के साथ बनता है।
Pradip Bhoir —|प्रदीप भोईर —|प्रदीप भोईर —
Prepared from pure Indian cow produce using time-honoured Vedic methods. Click|शुद्ध भारतीय गो-उत्पादनांपासून पारंपरिक वैदिक पद्धतीने तयार. क्लिक करा|शुद्ध भारतीय गौ-उत्पादों से पारंपरिक वैदिक विधि द्वारा तैयार। क्लिक करें
to order instantly or|लगेच ऑर्डरसाठी, किंवा|तुरंत ऑर्डर के लिए, या
for detailed guidance.|सविस्तर माहितीसाठी.|विस्तृत जानकारी के लिए।
Mauli Zero Chemical Milk|माऊली रसायनमुक्त दूध|माउली रसायन-मुक्त दूध
Freshest pure Desi cow milk — intellectual booster for babies, comparable to mother's milk.|ताजे शुद्ध देशी गाईचे दूध — बाळांसाठी बुद्धिवर्धक, आईच्या दुधासारखे.|ताज़ा शुद्ध देसी गाय का दूध — बच्चों के लिए बुद्धिवर्धक, माँ के दूध के समान।
litre|लिटर|लीटर
Butter Makkhan|लोणी|मक्खन
Traditional hand-churned white butter for cultivating sattvic temperament. Deeply medicinal.|सात्त्विक वृत्तीसाठी हाताने घुसळलेले पारंपरिक पांढरे लोणी. औषधी गुणांनी युक्त.|सात्त्विक स्वभाव के लिए हाथ से मथा पारंपरिक सफ़ेद मक्खन। औषधीय गुणों से भरपूर।
Mauli Pure Ghee|माऊली शुद्ध तूप|माउली शुद्ध घी
Prepared in vedic bilona method. Highly sattvic, medicinal, and deeply nourishing.|वैदिक बिलोना पद्धतीने तयार. अत्यंत सात्त्विक, औषधी आणि पौष्टिक.|वैदिक बिलोना विधि से तैयार। अत्यंत सात्त्विक, औषधीय और पौष्टिक।
gms|ग्रॅम|ग्राम
Butter Milk / Chhach|ताक|छाछ
Light refreshing traditional chaas. Excellent for food digestion and cooling the body.|हलके, ताजेतवाने पारंपरिक ताक. पचनासाठी आणि शरीराला थंडावा देण्यासाठी उत्तम.|हल्की, ताज़गी देने वाली पारंपरिक छाछ। पाचन और शरीर को ठंडक देने के लिए उत्तम।
Mauli Gomay Soap|माऊली गोमय साबण|माउली गोमय साबुन
Gobar-based herbal soap for daily bathing and relief from skin diseases. Gentle and natural.|रोजच्या स्नानासाठी शेणापासून बनवलेला वनौषधी साबण. त्वचाविकारांत आराम. सौम्य आणि नैसर्गिक.|रोज़ के स्नान के लिए गोबर से बना हर्बल साबुन। त्वचा रोगों में राहत। कोमल और प्राकृतिक।
Mauli Nasya Ghrut|माऊली नस्य घृत|माउली नस्य घृत
Panchgavya ghee for nasal use. Useful for Sinus, Migraine, Snoring and related issues.|नाकात टाकण्यासाठी पंचगव्य तूप. सायनस, मायग्रेन, घोरणे यांसाठी उपयुक्त.|नाक में डालने के लिए पंचगव्य घी। साइनस, माइग्रेन, खर्राटे में उपयोगी।
Vedic Ghee Making|वैदिक तूप निर्मिती|वैदिक घी निर्माण
Panchgavya Products|पंचगव्य उत्पादने|पंचगव्य उत्पाद
Mansoon Trip|पावसाळी सहल|मानसून यात्रा
Rooted in Seva|सेवेत रुजलेले|सेवा से जुड़े
Planting Hope, Nurturing Nature|आशेचे रोपण, निसर्गाचे संगोपन|आशा के पौधे, प्रकृति का पोषण
At. Narivali, Post Wakalan,|मु. नारिवली, पोस्ट वाकळण,|ग्राम नारिवली, पोस्ट वाकलण,
Tal & Dist – Thane – 400612|ता. व जि. – ठाणे – 400612|तहसील व ज़िला – ठाणे – 400612
Maharashtra, India|महाराष्ट्र, भारत|महाराष्ट्र, भारत
Call / WhatsApp|कॉल / WhatsApp|कॉल / WhatsApp
Daily: 7:00 AM – 12:00 PM|दररोज: सकाळी ७:०० – दुपारी १२:००|प्रतिदिन: सुबह 7:00 – दोपहर 12:00
Evening: 4:00 PM – 7:00 PM|संध्याकाळी: ४:०० – ७:००|शाम: 4:00 – 7:00
Speak to Pradip Bhoir for personalised guidance on which products suit your needs. Fast delivery across Maharashtra.|तुमच्यासाठी योग्य उत्पादन निवडण्यासाठी प्रदीप भोईर यांच्याशी बोला. महाराष्ट्रभर जलद डिलिव्हरी.|अपने लिए सही उत्पाद चुनने हेतु प्रदीप भोईर से बात करें। पूरे महाराष्ट्र में तेज़ डिलीवरी।
Chat with Pradip Bhoir on WhatsApp|प्रदीप भोईर यांच्याशी WhatsApp वर बोला|प्रदीप भोईर से WhatsApp पर बात करें
Real experiences from families who use our Panchgavya products daily.|आमची पंचगव्य उत्पादने रोज वापरणाऱ्या कुटुंबांचे अनुभव.|हमारे पंचगव्य उत्पाद रोज़ उपयोग करने वाले परिवारों के अनुभव।
Celebrate your special occasions with divine blessings. Book a Gau Puja, Goshala visit, or Birthday Seva and receive the grace of Gau Mata.|खास प्रसंग दिव्य आशीर्वादाने साजरे करा. गोपूजा, गोशाळा भेट किंवा वाढदिवस सेवा बुक करा.|अपने खास अवसर दिव्य आशीर्वाद के साथ मनाएँ। गौ पूजा, गोशाला दर्शन या जन्मदिन सेवा बुक करें।
Sacred puja with Vedic rituals at the Goshala. Blessings for health & prosperity.|गोशाळेत वैदिक विधींसह पूजा. आरोग्य आणि समृद्धीसाठी आशीर्वाद.|गोशाला में वैदिक विधि से पूजा। स्वास्थ्य और समृद्धि का आशीर्वाद।
Free|मोफत|निःशुल्क
Visit our cows, feed them and experience the divine energy. Perfect for families.|गाईंना भेटा, चारा द्या आणि दिव्य ऊर्जा अनुभवा. कुटुंबांसाठी उत्तम.|गायों से मिलें, उन्हें खिलाएँ और दिव्य ऊर्जा अनुभव करें। परिवारों के लिए उत्तम।
Celebrate birthdays & anniversaries with Gau Seva. Certificate of Seva provided.|वाढदिवस आणि लग्नाचा वाढदिवस गोसेवेने साजरा करा. सेवा प्रमाणपत्र दिले जाईल.|जन्मदिन और वर्षगाँठ गौ सेवा से मनाएँ। सेवा प्रमाणपत्र दिया जाएगा।
Feed our cows for a day. Receive a photo of the seva & acknowledgement.|एक दिवस आमच्या गाईंना चारा द्या. सेवेचा फोटो आणि पोचपावती मिळेल.|एक दिन हमारी गायों को चारा खिलाएँ। सेवा की फ़ोटो और रसीद मिलेगी।
Mauli Go-Vardhan Goshala|माऊली गो-वर्धन गोशाळा|माउली गो-वर्धन गोशाला
Narivali, Wakalan, Thane – 400612|नारिवली, वाकळण, ठाणे – 400612|नारिवली, वाकलण, ठाणे – 400612
Where Krishna Awaits|जिथे श्रीकृष्ण वाट पाहतो|जहाँ श्रीकृष्ण प्रतीक्षा करते हैं
Book Puja|पूजा बुक करा|पूजा बुक करें
kg|किलो|किलो
Moments of seva, tradition and devotion from Mauli Go-Vardhan Goshala — glimpse our latest visits, celebrations and everyday stories.|माऊली गो-वर्धन गोशाळेतील सेवा, परंपरा आणि भक्तीचे क्षण — आमच्या भेटी, उत्सव आणि रोजच्या गोष्टी पहा.|माउली गो-वर्धन गोशाला से सेवा, परंपरा और भक्ति के पल — हमारी यात्राएँ, उत्सव और रोज़ की कहानियाँ देखें।
July 18 2026|१८ जुलै २०२६|18 जुलाई 2026
As part of our ongoing effort to care for Mother Nature, our team and volunteers came together to plant young saplings. Every small tree planted today is a step toward expanding our green cover and restoring harmony with nature.|निसर्गाची काळजी घेण्यासाठी आमची टीम आणि स्वयंसेवकांनी रोपे लावली. आज लावलेले प्रत्येक छोटे झाड हिरवाई वाढवण्याच्या दिशेने एक पाऊल आहे.|प्रकृति की देखभाल के लिए हमारी टीम और स्वयंसेवकों ने पौधे लगाए। आज लगाया हर छोटा पेड़ हरियाली बढ़ाने की ओर एक कदम है।
July 2026|जुलै २०२६|जुलाई 2026
Giving back to the earth that sustains us! During our recent trip, we planted multiple small trees to nurture the environment, provide natural shelter, and keep our surroundings green and blessed.|आपल्याला जगवणाऱ्या धरतीला परतफेड! अलीकडच्या सहलीत आम्ही पर्यावरण जपण्यासाठी आणि सावलीसाठी अनेक छोटी झाडे लावली.|धरती माँ को कुछ लौटाने का प्रयास! हाल की यात्रा में हमने पर्यावरण और छाया के लिए कई छोटे पेड़ लगाए।
Greening the Earth: Our Tree Trip|हरित धरती: आमची वृक्ष सहल|हरी धरती: हमारी वृक्ष यात्रा
Our volunteers gathered to plant dozens of saplings across the land—nurturing nature, restoring our green footprint, and caring for the environment step by step.|आमच्या स्वयंसेवकांनी निसर्ग जपण्यासाठी अनेक रोपे लावली.|हमारे स्वयंसेवकों ने प्रकृति की रक्षा के लिए कई पौधे लगाए।
May 2026|मे २०२६|मई 2026
Monsoon Magic: A Journey Through Greenerya|पावसाळ्याची जादू: हिरवाईतील प्रवास|मानसून का जादू: हरियाली की यात्रा
As the monsoon rains bring fresh life to the earth, our team took a scenic trip to connect with nature and care for our green surroundings. Embracing the refreshing showers, we spent the day nurturing young plants and celebrating the natural beauty around us.|पावसाने धरतीला नवचैतन्य दिले असताना आमची टीम निसर्गरम्य सहलीला गेली. सरींचा आनंद घेत आम्ही रोपांची काळजी घेतली आणि निसर्गसौंदर्य अनुभवले.|जब बारिश ने धरती में नई जान भरी, हमारी टीम प्रकृति की सैर पर निकली। फुहारों का आनंद लेते हुए हमने पौधों की देखभाल की।
A Journey Through Greenery|हिरवाईतील प्रवास|हरियाली की यात्रा
Our team embraced the lush green rains during our recent monsoon getaway—spending the day surrounded by nature, planting saplings, and experiencing the refreshing beauty of the season.|पावसाळी सहलीत आमच्या टीमने निसर्गाच्या सान्निध्यात दिवस घालवला, रोपे लावली आणि ऋतूचे सौंदर्य अनुभवले.|मानसून यात्रा में हमारी टीम ने प्रकृति के बीच दिन बिताया, पौधे लगाए और मौसम की सुंदरता का आनंद लिया।
Welcoming the Rains: Nature in Full Bloom|पावसाचे स्वागत: बहरलेला निसर्ग|बारिश का स्वागत: खिलती प्रकृति
Rain, greens, and devotion! Our monsoon trip brought volunteers together to serve amidst nature's lush green canopy. From tending to the grounds to enjoying the tranquil rains, it was a day filled with peace, gratitude, and togetherness."|पाऊस, हिरवाई आणि भक्ती! पावसाळी सहलीत स्वयंसेवकांनी एकत्र सेवा केली. हा दिवस शांती, कृतज्ञता आणि एकोप्याने भरलेला होता.|बारिश, हरियाली और भक्ति! मानसून यात्रा में स्वयंसेवकों ने मिलकर सेवा की। दिन शांति, कृतज्ञता और अपनेपन से भरा रहा।
Very happy with my purchase. The products are pure, the packaging is good, and the delivery was on time. Will definitely order again."|खरेदीने खूप समाधान झाले. उत्पादने शुद्ध, पॅकिंग चांगले आणि डिलिव्हरी वेळेवर. पुन्हा नक्की मागवू.|खरीदारी से बहुत खुश हूँ। उत्पाद शुद्ध, पैकिंग अच्छी और डिलीवरी समय पर। फिर ज़रूर मँगाएँगे।
Sunita Raut|सुनीता राऊत|सुनीता राऊत
Thane, Maharashtra|ठाणे, महाराष्ट्र|ठाणे, महाराष्ट्र
The milk is fresh, tasty, and completely natural. My family enjoys it every day. Great service and reliable delivery."|दूध ताजे, चविष्ट आणि पूर्णपणे नैसर्गिक आहे. घरचे रोज आवडीने घेतात. उत्तम सेवा.|दूध ताज़ा, स्वादिष्ट और पूरी तरह प्राकृतिक है। परिवार रोज़ आनंद लेता है। बढ़िया सेवा।
Anil Kulkarni|अनिल कुलकर्णी|अनिल कुलकर्णी
Kalyan, Maharashtra|कल्याण, महाराष्ट्र|कल्याण, महाराष्ट्र
Excellent experience with Mauli Goshala. The products are authentic, and you can really feel the difference in quality. Keep up the great work!"|उत्तम अनुभव. उत्पादने अस्सल आहेत आणि दर्जातील फरक जाणवतो.|बेहतरीन अनुभव। उत्पाद असली हैं और गुणवत्ता का फ़र्क महसूस होता है।
Priya Mestry|प्रिया मेस्त्री|प्रिया मेस्त्री
Dombivli, Maharashtra|डोंबिवली, महाराष्ट्र|डोंबिवली, महाराष्ट्र
We ordered Dhupbatti and Gomay Soap for our home puja. The fragrance is divine and very pure. Will definitely order again. Truly a blessed Goshala!"|घरच्या पूजेसाठी धूपबत्ती आणि गोमय साबण मागवला. सुगंध दिव्य आणि शुद्ध आहे. पुन्हा नक्की मागवू.|घर की पूजा के लिए धूपबत्ती और गोमय साबुन मँगाया। सुगंध दिव्य और शुद्ध है। फिर ज़रूर मँगाएँगे।
Vijay Desai|विजय देसाई|विजय देसाई
Navi Mumbai, Maharashtra|नवी मुंबई, महाराष्ट्र|नवी मुंबई, महाराष्ट्र
Mauli Go-Vardhan Goshala · All rights reserved · Made with 🙏 in Maharashtra|माऊली गो-वर्धन गोशाळा · सर्व हक्क राखीव · महाराष्ट्रात 🙏 ने बनवले|माउली गो-वर्धन गोशाला · सर्वाधिकार सुरक्षित · महाराष्ट्र में 🙏 से निर्मित
Featured|विशेष|विशेष
All Products|सर्व उत्पादने|सभी उत्पाद
All Panchgavya Products|सर्व पंचगव्य उत्पादने|सभी पंचगव्य उत्पाद
pure products made from sacred Indian cow — dairy, wellness, skin care, spiritual & home.|पवित्र भारतीय गाईपासून शुद्ध उत्पादने — दुग्धजन्य, आरोग्य, त्वचा, अध्यात्म आणि घर.|पवित्र भारतीय गाय से शुद्ध उत्पाद — डेयरी, स्वास्थ्य, त्वचा, आध्यात्म और घर।
Oral Care|मुख निगा|मुख देखभाल
Spiritual|अध्यात्म|आध्यात्मिक
Pain Care|वेदना निवारण|दर्द राहत
Bath|स्नान|स्नान
Protection|संरक्षण|सुरक्षा
Intellectual booster for babies, similar to mother's milk|बाळांसाठी बुद्धिवर्धक, आईच्या दुधासारखे|बच्चों के लिए बुद्धिवर्धक, माँ के दूध के समान
For cultivating sattvic vritti and medicinal use|सात्त्विक वृत्ती आणि औषधी उपयोगासाठी|सात्त्विक वृत्ति और औषधीय उपयोग के लिए
Useful for food digestion and heat absorption|पचन आणि उष्णता शोषणासाठी उपयुक्त|पाचन और गर्मी सोखने में उपयोगी
Made in vedic manner, very sattvic & medicinal|वैदिक पद्धतीने बनवलेले, सात्त्विक व औषधी|वैदिक विधि से बना, सात्त्विक व औषधीय
Go-ark Tulsi Ghanvati|गो-अर्क तुळशी घनवटी|गो-अर्क तुलसी घनवटी
Useful on piles and kapha diseases|मूळव्याध आणि कफ विकारांवर उपयुक्त|बवासीर और कफ रोगों में उपयोगी
Go-ark Prajkta Ghanvati|गो-अर्क प्राजक्ता घनवटी|गो-अर्क पारिजात घनवटी
Useful for joint pain & vata|सांधेदुखी आणि वातासाठी उपयुक्त|जोड़ों के दर्द और वात में उपयोगी
Go-ark Arjun Ghanvati|गो-अर्क अर्जुन घनवटी|गो-अर्क अर्जुन घनवटी
Useful on heart and blood related diseases|हृदय आणि रक्तविकारांवर उपयुक्त|हृदय और रक्त रोगों में उपयोगी
Go-ark Pashanbhed Ghanvati|गो-अर्क पाषाणभेद घनवटी|गो-अर्क पाषाणभेद घनवटी
Useful for kidney stones|मूतखड्यासाठी उपयुक्त|पथरी में उपयोगी
Go-ark Amrutvel Ghanvati|गो-अर्क अमृतवेल घनवटी|गो-अर्क गिलोय घनवटी
Useful for diabetes|मधुमेहासाठी उपयुक्त|मधुमेह में उपयोगी
Go-ark Punarnava Ghanvati|गो-अर्क पुनर्नवा घनवटी|गो-अर्क पुनर्नवा घनवटी
Mauli Divya Dant Manjan|माऊली दिव्य दंतमंजन|माउली दिव्य दंत मंजन
For clean, healthy teeth and gums. For bad breath|स्वच्छ, निरोगी दात-हिरड्यांसाठी. तोंडाच्या दुर्गंधीवर|साफ़, स्वस्थ दाँत-मसूड़ों के लिए। मुँह की दुर्गंध में
Mauli Suvasik Utne|माऊली सुवासिक उटणे|माउली सुगंधित उबटन
For Abhyang bath|अभ्यंग स्नानासाठी|अभ्यंग स्नान के लिए
Mauli Netra Aushdhi|माऊली नेत्र औषधी|माउली नेत्र औषधि
For redness of the eyes and other eye diseases|डोळ्यांची लाली व इतर नेत्रविकारांसाठी|आँखों की लाली व अन्य नेत्र रोगों के लिए
Mauli Karn Aushdhi|माऊली कर्ण औषधी|माउली कर्ण औषधि
For ear diseases|कानाच्या विकारांसाठी|कान के रोगों के लिए
Mauli Amrutdhara|माऊली अमृतधारा|माउली अमृतधारा
For body pain, Joint pain|अंगदुखी, सांधेदुखीसाठी|बदन दर्द, जोड़ों के दर्द के लिए
Mauli Dhupbatti|माऊली धूपबत्ती|माउली धूपबत्ती
Purifies atmosphere, produces plenty of oxygen|वातावरण शुद्ध करते, भरपूर प्राणवायू निर्माण करते|वातावरण शुद्ध करती है, भरपूर ऑक्सीजन बनाती है
Mauli Go-nail|माऊली गोनाईल|माउली गोनाइल
Natural floor cleaner|नैसर्गिक फरशी स्वच्छक|प्राकृतिक फ़र्श क्लीनर
For Sinus, Migraine, Snoring — nasal Panchgavya ghee|सायनस, मायग्रेन, घोरणे — नाकासाठी पंचगव्य तूप|साइनस, माइग्रेन, खर्राटे — नाक के लिए पंचगव्य घी
Useful for daily bathing and skin diseases|रोजचे स्नान आणि त्वचाविकारांसाठी|रोज़ के स्नान और त्वचा रोगों के लिए
Mauli Panchgavya Soap|माऊली पंचगव्य साबण|माउली पंचगव्य साबुन
Useful for daily bathing|रोजच्या स्नानासाठी|रोज़ के स्नान के लिए
Mauli Takrarist|माऊली तक्रारिष्ट|माउली तक्रारिष्ट
Useful in acidity, loss of appetite, constipation|आम्लपित्त, भूक न लागणे, बद्धकोष्ठतेवर उपयुक्त|एसिडिटी, भूख न लगना, कब्ज़ में उपयोगी
Mauli Shat Dhaut Ghrut|माऊली शतधौत घृत|माउली शतधौत घृत
Useful in skin diseases, wounds and rheumatic disease|त्वचाविकार, जखमा आणि संधिवातावर उपयुक्त|त्वचा रोग, घाव और गठिया में उपयोगी
Anti Radiation Chip|अँटी रेडिएशन चिप|एंटी रेडिएशन चिप
To avoid harmful radiation|हानिकारक किरणे टाळण्यासाठी|हानिकारक विकिरण से बचाव के लिए
Direct Ordering|थेट ऑर्डर|सीधा ऑर्डर
Order Any Product Directly|कोणतेही उत्पादन थेट मागवा|कोई भी उत्पाद सीधे मँगाएँ
Click|क्लिक करा|क्लिक करें
on any product card to open WhatsApp with your order details pre-filled. Or call Pradip Bhoir directly for bulk or special orders.|कोणत्याही उत्पादनावर, आणि तपशील भरलेला WhatsApp संदेश उघडेल. मोठ्या ऑर्डरसाठी प्रदीप भोईर यांना कॉल करा.|किसी भी उत्पाद पर, और विवरण भरा WhatsApp संदेश खुलेगा। बड़े ऑर्डर के लिए प्रदीप भोईर को कॉल करें।
WhatsApp Order|WhatsApp ऑर्डर|WhatsApp ऑर्डर
Call Now|आता कॉल करा|अभी कॉल करें
Mauli Go-Vardhan Goshala · All rights reserved|माऊली गो-वर्धन गोशाळा · सर्व हक्क राखीव|माउली गो-वर्धन गोशाला · सर्वाधिकार सुरक्षित`;
  const dict = new Map(rows.split('\n').map(r => { const [en, mr, hi] = r.split('|'); return [en, { en, mr, hi }]; }));
  const originals = new WeakMap();
  let lang = 'en';
  try { lang = localStorage.getItem('mauliLang') || 'en'; } catch (e) {}

  function translate(root) {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node = root.nodeType === 3 ? root : walk.nextNode();
    for (; node; node = walk.nextNode()) {
      if (node.parentElement && node.parentElement.closest('script,style,.lang-select')) continue;
      const en = originals.get(node) ?? node.nodeValue;
      // keep emojis, arrows and spaces around the words
      const [, start, words, end] = en.match(/^([^A-Za-z]*)([\s\S]*?)([\s→✓]*)$/);
      const hit = dict.get(words.replace(/\s+/g, ' '));
      if (!hit) continue;
      originals.set(node, en);
      node.nodeValue = start + hit[lang] + end;
    }
  }

  const select = document.createElement('div');
  select.className = 'lang-select';
  select.setAttribute('role', 'group');
  select.setAttribute('aria-label', 'Language');
  const buttons = [['en', 'English'], ['mr', 'मराठी'], ['hi', 'हिन्दी']].map(([v, t]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = t;
    b.setAttribute('aria-pressed', v === lang);
    b.addEventListener('click', () => {
      lang = v;
      try { localStorage.setItem('mauliLang', lang); } catch (e) {}
      document.documentElement.lang = lang;
      buttons.forEach(x => x.setAttribute('aria-pressed', x === b));
      translate(document.body);
    });
    select.append(b);
    return b;
  });
  const bar = document.querySelector('.nav-inner');
  if (bar) bar.insertBefore(select, bar.querySelector('.cart-open') || bar.querySelector('.hamburger'));
  else document.body.append(select);
  document.documentElement.lang = lang;

  // runs after the cart and banner are built, and again when they change
  setTimeout(() => {
    translate(document.body);
    new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(translate)))
      .observe(document.body, { childList: true, subtree: true });
  });
});
