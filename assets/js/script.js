/**
 * ============================================================================
 * MANOJ ❤️ SAKSHI – ROYAL INDIAN WEDDING INVITATION SCRIPT
 * Pure Vanilla JavaScript + Bootstrap 5.3 + AOS + GSAP 3
 * ============================================================================
 */

"use strict";

/* ============================================================================
   1. EDITABLE WEDDING CONFIGURATION
   Update any couple details, dates, venues, events, or gallery items below.
   ============================================================================ */
const WEDDING_CONFIG = {
  groomFullName: "Manoj Prajapati",
  brideFullName: "Sakshi Prajapati",
  groomFirstName: "MANOJ",
  brideFirstName: "SAKSHI",
  coupleTitleShort: "Manoj ❤️ Sakshi",
  coupleTitleFull: "Manoj Prajapati & Sakshi Prajapati",
  groomParents: "Son of Shri Ajaybhai & Smt. Manishaben Prajapati",
  brideParents: "Daughter of Shri Bipinbhai & Smt. Sudhaben Prajapati",
  groomBio:
    "Grounded in tradition, driven by warmth, and blessed with an ever-smiling heart—Manoj steps into a lifetime of togetherness with devotion and joy.",
  brideBio:
    "Radiant with grace, kindness, and timeless elegance—Sakshi brings light, laughter, and boundless love into every cherished moment ahead.",

  heroSubHeader: "Together With Their Families",
  heroTagline: "A sacred union of two souls, blessed by tradition, love, and eternal joy.",
  weddingDateDisplay: "29 January 2026",
  weddingDateUpper: "29 JANUARY 2026",
  countdownSubtitle: "29 January 2026 • Auspicious Wedding Muhurat",
  // ISO 8601 date string (IST +05:30). If past, countdown automatically displays "Our Forever Journey Has Begun ❤️"
  weddingDateISO: "2026-01-29T19:00:00+05:30",

  venueName: "Shiv Ashish Party Plot",
  venueAddress: "Shiv Ashish Party Plot, Vadodara, Gujarat",
  venueTiming: "07:00 PM Onwards",
  venueContact: "+91 91069 34787",
  venueMapQuery: "Shiv Ashish Party Plot, Vadodara, Gujarat",
  venueDirectionsUrl: "https://maps.app.goo.gl/JNwELZBbDYWyEKhf8",
  venueMapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d548.6352405875293!2d73.23959316742922!3d22.324791555095782!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fcff648b4a285%3A0xfbe5a460c5fdf8f8!2sShiv%20Ashish%20Party%20Plot!5e0!3m2!1sen!2sin!4v1797333784989!5m2!1sen!2sin",

  // Email notification settings (Both From & To fixed to pragneshprajapati1124@gmail.com)
  // Fill in your EmailJS IDs below so emails send FROM & TO pragneshprajapati1124@gmail.com.
  // Until those 3 IDs are added, FormSubmit AJAX is used as fallback when hosted on HTTP/HTTPS.
  fromEmail: "pragneshprajapati1124@gmail.com",
  toEmail: "pragneshprajapati1124@gmail.com",
  emailJsPublicKey: "",
  emailJsServiceId: "",
  emailJsTemplateId: "",
  emailNotificationEndpoint: "https://formsubmit.co/ajax/pragneshprajapati1124@gmail.com",

  // Optional backend endpoint for future RSVP API integration
  rsvpEndpointUrl: "https://formsubmit.co/ajax/pragneshprajapati1124@gmail.com",

  events: [
    {
      id: "ganesh-sthapana",
      title: "Ganesh Sthapana",
      icon: "bi-brightness-high-fill",
      date: "27 January 2026 (Tentative)",
      time: "09:30 AM Onwards (Editable)",
      venue: "Prajapati Family Courtyard (Editable)",
      description:
        "Invoking Lord Ganesha's divine blessings for an auspicious, harmonious, and joyous beginning to the wedding festivities.",
      image: "assets/images/gallery/ganesh-sthapana.jpg",
      icsStart: "20260127T093000",
      icsEnd: "20260127T120000"
    },
    {
      id: "mehndi",
      title: "Mehndi Ceremony",
      icon: "bi-flower1",
      date: "27 January 2026 (Tentative)",
      time: "04:00 PM Onwards (Editable)",
      venue: "Rose Pavilion Lawn (Editable)",
      description:
        "An afternoon of intricate henna artistry, folk melodies, vibrant hues, and sweet laughter among family and friends.",
      image: "assets/images/gallery/mehndi.jpg",
      icsStart: "20260127T160000",
      icsEnd: "20260127T193000"
    },
    {
      id: "haldi",
      title: "Haldi Ceremony",
      icon: "bi-sun-fill",
      date: "28 January 2026 (Tentative)",
      time: "10:00 AM Onwards (Editable)",
      venue: "Marigold Heritage Courtyard (Editable)",
      description:
        "Bathing the bride and groom in sacred golden turmeric, rose water, and heartfelt blessings beneath canopies of marigold.",
      image: "assets/images/gallery/haldi.jpg",
      icsStart: "20260128T100000",
      icsEnd: "20260128T130000"
    },
    {
      id: "sangeet",
      title: "Sangeet Ceremony",
      icon: "bi-music-note-list",
      date: "28 January 2026 (Tentative)",
      time: "07:30 PM Onwards (Editable)",
      venue: "Crystal Durbar Hall (Editable)",
      description:
        "A dazzling royal evening of music, choreographed family dances, and joyful celebration under glittering chandeliers.",
      image: "assets/images/gallery/sangeet.jpg",
      icsStart: "20260128T193000",
      icsEnd: "20260128T233000"
    },
    {
      id: "wedding",
      title: "Wedding Ceremony",
      icon: "bi-hearts",
      date: "29 January 2026",
      time: "07:00 PM • Shubh Muhurat (Editable)",
      venue: "Royal Mandap Courtyard (Editable)",
      description:
        "Baraat welcome, Jaimala, and the sacred Saat Phere around the holy fire as Manoj and Sakshi unite forever.",
      image: "assets/images/gallery/wedding-ceremony.jpg",
      icsStart: "20260129T190000",
      icsEnd: "20260129T235900"
    },
    {
      id: "reception",
      title: "Reception",
      icon: "bi-gem",
      date: "30 January 2026 (Tentative)",
      time: "07:30 PM Onwards (Editable)",
      venue: "Grand Maharaja Ballroom (Editable)",
      description:
        "An elegant candlelit dinner gala celebrating the newlyweds with royal hospitality, music, and warm blessings.",
      image: "assets/images/gallery/reception.jpg",
      icsStart: "20260130T193000",
      icsEnd: "20260130T230000"
    }
  ],

  gallery: [
    {
      src: "assets/images/couple.jpg",
      caption: "Manoj & Sakshi — Royal Couple Portrait",
      category: "couple",
      categoryLabel: "Couple"
    },
    {
      src: "assets/images/gallery/wedding-ceremony.jpg",
      caption: "The Sacred Royal Mandap",
      category: "ceremonies",
      categoryLabel: "Ceremonies"
    },
    {
      src: "assets/images/gallery/sangeet.jpg",
      caption: "Sangeet Gala Under Chandeliers",
      category: "celebrations",
      categoryLabel: "Celebrations"
    },
    {
      src: "assets/images/groom.jpg",
      caption: "Manoj Prajapati — The Royal Groom",
      category: "couple",
      categoryLabel: "Couple"
    },
    {
      src: "assets/images/gallery/haldi.jpg",
      caption: "Golden Haldi & Marigold Blessings",
      category: "ceremonies",
      categoryLabel: "Ceremonies"
    },
    {
      src: "assets/images/bride.jpg",
      caption: "Sakshi Prajapati — Radiant Bride",
      category: "couple",
      categoryLabel: "Couple"
    },
    {
      src: "assets/images/gallery/ganesh-sthapana.jpg",
      caption: "Auspicious Ganesh Sthapana Altar",
      category: "ceremonies",
      categoryLabel: "Ceremonies"
    },
    {
      src: "assets/images/gallery/story-proposal.jpg",
      caption: "Candlelit Terrace Proposal",
      category: "couple",
      categoryLabel: "Couple"
    },
    {
      src: "assets/images/gallery/reception.jpg",
      caption: "Grand Royal Reception Banquet",
      category: "celebrations",
      categoryLabel: "Celebrations"
    }
  ]
};

/* ============================================================================
   2. APPLICATION STATE
   ============================================================================ */
const AppState = {
  isEnvelopeOpened: false,
  hasEnteredSite: false,
  isMusicPlaying: false,
  usingSynthFallback: false,
  synthTimerId: null,
  audioCtx: null,
  activeFilter: "all",
  filteredGallery: [...WEDDING_CONFIG.gallery],
  currentLightboxIndex: 0
};

/* ============================================================================
   3. HYDRATE EDITABLE CONFIG INTO DOM
   ============================================================================ */
function hydrateWeddingConfig() {
  document.title = `${WEDDING_CONFIG.coupleTitleShort} – Wedding Invitation`;

  const configMap = {
    groomFullName: WEDDING_CONFIG.groomFullName,
    brideFullName: WEDDING_CONFIG.brideFullName,
    groomFirstName: WEDDING_CONFIG.groomFirstName,
    brideFirstName: WEDDING_CONFIG.brideFirstName,
    coupleTitleFull: WEDDING_CONFIG.coupleTitleFull,
    groomParents: WEDDING_CONFIG.groomParents,
    brideParents: WEDDING_CONFIG.brideParents,
    groomBio: WEDDING_CONFIG.groomBio,
    brideBio: WEDDING_CONFIG.brideBio,
    heroSubHeader: WEDDING_CONFIG.heroSubHeader,
    heroTagline: WEDDING_CONFIG.heroTagline,
    weddingDateDisplay: WEDDING_CONFIG.weddingDateDisplay,
    weddingDateUpper: WEDDING_CONFIG.weddingDateUpper,
    countdownSubtitle: WEDDING_CONFIG.countdownSubtitle,
    venueName: WEDDING_CONFIG.venueName,
    venueTiming: WEDDING_CONFIG.venueTiming,
    venueContact: WEDDING_CONFIG.venueContact
  };

  Object.entries(configMap).forEach(([key, value]) => {
    document.querySelectorAll(`[data-config="${key}"]`).forEach((el) => {
      el.textContent = value;
    });
  });

  const venueAddressEl = document.querySelector('[data-config="venueAddress"]');
  if (venueAddressEl) {
    venueAddressEl.textContent = WEDDING_CONFIG.venueAddress;
  }

  const encodedQuery = encodeURIComponent(WEDDING_CONFIG.venueMapQuery);
  const directionsBtn = document.getElementById("getDirectionsBtn");
  if (directionsBtn) {
    directionsBtn.href =
      WEDDING_CONFIG.venueDirectionsUrl ||
      `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;
  }
  const mapIframe = document.getElementById("venueMapIframe");
  if (mapIframe) {
    mapIframe.src =
      WEDDING_CONFIG.venueMapEmbedUrl ||
      `https://www.google.com/maps?q=${encodedQuery}&output=embed`;
  }
}

/* ============================================================================
   4. PRELOADER & CINEMATIC OPENING ENVELOPE
   ============================================================================ */
function initPreloaderAndEnvelope() {
  const preloader = document.getElementById("royal-preloader");
  const hidePreloader = () => {
    if (preloader && !preloader.classList.contains("hidden")) {
      preloader.classList.add("hidden");
    }
  };

  window.addEventListener("load", () => {
    setTimeout(hidePreloader, 550);
  });
  // Safety fallback in case external fonts/resources resolve slowly
  setTimeout(hidePreloader, 2200);

  const envelope = document.getElementById("royalEnvelope");
  const waxSealBtn = document.getElementById("waxSealBtn");
  const quickOpenBtn = document.getElementById("quickOpenEnvelopeBtn");
  const enterBtn = document.getElementById("enterInvitationBtn");
  const openingScreen = document.getElementById("opening-screen");
  const tapHint = document.getElementById("openingTapHint");

  const openEnvelope = () => {
    if (AppState.isEnvelopeOpened || !envelope) return;
    AppState.isEnvelopeOpened = true;
    envelope.classList.add("is-open");

    if (tapHint) {
      tapHint.textContent = "Your Royal Invitation is Unsealed — Welcome!";
    }
    if (quickOpenBtn) {
      quickOpenBtn.style.opacity = "0";
      quickOpenBtn.style.pointerEvents = "none";
    }
  };

  if (waxSealBtn) waxSealBtn.addEventListener("click", openEnvelope);
  if (quickOpenBtn) quickOpenBtn.addEventListener("click", openEnvelope);

  const enterSiteWithGuest = (guestName) => {
    if (AppState.hasEnteredSite) return;
    AppState.hasEnteredSite = true;

    if (openingScreen) {
      openingScreen.classList.add("dismissed");
    }
    document.body.classList.remove("envelope-locked");

    // Pre-fill RSVP Guest Name for convenience
    const rsvpNameInput = document.getElementById("rsvpName");
    if (rsvpNameInput && guestName && !rsvpNameInput.value.trim()) {
      rsvpNameInput.value = guestName;
    }

    // Start ambient music on explicit user interaction
    if (!AppState.isMusicPlaying) {
      toggleWeddingMusic(true);
    }

    if (guestName) {
      showToast(`Welcome, ${guestName}! Enjoy the royal wedding invitation.`);
    }

    // Trigger Hero entrance & refresh scroll animations
    setTimeout(() => {
      runHeroEntranceAnimations();
      if (typeof AOS !== "undefined") {
        AOS.refresh();
      }
      if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.refresh();
      }
    }, 320);
  };

  const welcomeModalEl = document.getElementById("guestWelcomeModal");
  const welcomeForm = document.getElementById("guestWelcomeForm");
  const welcomeNameInput = document.getElementById("welcomeGuestName");

  if (enterBtn) {
    enterBtn.addEventListener("click", () => {
      if (AppState.hasEnteredSite) return;

      if (welcomeModalEl && typeof bootstrap !== "undefined") {
        try {
          const savedName = localStorage.getItem("manoj_sakshi_guest_name") || "";
          if (welcomeNameInput && savedName && !welcomeNameInput.value.trim()) {
            welcomeNameInput.value = savedName;
          }
        } catch (_err) {
          // Ignore storage restrictions
        }

        const welcomeModal = bootstrap.Modal.getOrCreateInstance(welcomeModalEl);
        welcomeModal.show();
        setTimeout(() => {
          if (welcomeNameInput) welcomeNameInput.focus();
        }, 280);
      } else {
        enterSiteWithGuest("");
      }
    });
  }

  if (welcomeForm && welcomeNameInput) {
    welcomeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const guestName = welcomeNameInput.value.trim();

      if (guestName.length < 2) {
        welcomeNameInput.classList.add("is-invalid");
        welcomeNameInput.focus();
        return;
      }

      welcomeNameInput.classList.remove("is-invalid");
      welcomeNameInput.classList.add("is-valid");

      try {
        localStorage.setItem("manoj_sakshi_guest_name", guestName);
      } catch (_err) {
        // Ignore storage restrictions
      }

      // Send guest name email notification asynchronously without blocking website entry
      sendEmailNotification(`New Wedding Invitation Visitor: ${guestName}`, {
        visitorName: guestName,
        event: "Clicked Enter Wedding Invitation",
        visitedAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
        pageUrl: window.location.href
      });

      if (welcomeModalEl && typeof bootstrap !== "undefined") {
        bootstrap.Modal.getOrCreateInstance(welcomeModalEl).hide();
      }

      enterSiteWithGuest(guestName);
    });
  }
}

/* ============================================================================
   5. FLOATING PETALS & GOLDEN PARTICLES
   ============================================================================ */
function spawnPetals(containerId, count) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const petal = document.createElement("span");
    const isGold = i % 3 === 0;
    petal.className = isGold ? "rose-petal gold-petal" : "rose-petal";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty("--fall-dur", `${8 + Math.random() * 8}s`);
    petal.style.setProperty("--fall-delay", `${-Math.random() * 12}s`);
    petal.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 160}px`);
    petal.style.transform = `scale(${0.7 + Math.random() * 0.6})`;
    fragment.appendChild(petal);
  }
  container.appendChild(fragment);
}

function startSparklesCanvas(canvasId, particleCount, colorRgb) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  const particles = Array.from({ length: particleCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 0.9 + Math.random() * 2.2,
    vy: -0.25 - Math.random() * 0.45,
    vx: (Math.random() - 0.5) * 0.3,
    alpha: 0.25 + Math.random() * 0.65,
    phase: Math.random() * Math.PI * 2
  }));

  function render() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.y += p.vy;
      p.x += p.vx;
      p.phase += 0.03;

      if (p.y < -10) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      const twinkle = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${colorRgb}, ${twinkle.toFixed(2)})`;
      ctx.fill();
    }
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
}

/* ============================================================================
   6. REAL-TIME COUNTDOWN TIMER
   ============================================================================ */
function initCountdownTimer() {
  const targetTime = new Date(WEDDING_CONFIG.weddingDateISO).getTime();
  const gridEl = document.getElementById("countdownGrid");
  const passedEl = document.getElementById("countdownPassedBanner");
  const daysEl = document.getElementById("cdDays");
  const hoursEl = document.getElementById("cdHours");
  const minsEl = document.getElementById("cdMinutes");
  const secsEl = document.getElementById("cdSeconds");

  if (!gridEl || !passedEl) return;

  const pad = (n) => String(n).padStart(2, "0");
  let timerId = null;

  const update = () => {
    const now = Date.now();
    const diff = targetTime - now;

    if (Number.isNaN(targetTime) || diff <= 0) {
      gridEl.classList.add("d-none");
      passedEl.classList.remove("d-none");
      if (timerId) clearInterval(timerId);
      return;
    }

    gridEl.classList.remove("d-none");
    passedEl.classList.add("d-none");

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    if (daysEl) daysEl.textContent = pad(days);
    if (hoursEl) hoursEl.textContent = pad(hours);
    if (minsEl) minsEl.textContent = pad(mins);
    if (secsEl) secsEl.textContent = pad(secs);
  };

  update();
  timerId = setInterval(update, 1000);
}

/* ============================================================================
   7. WEDDING EVENTS & CALENDAR DOWNLOAD (.ICS)
   ============================================================================ */
function renderWeddingEvents() {
  const grid = document.getElementById("eventsGrid");
  if (!grid) return;

  grid.innerHTML = WEDDING_CONFIG.events
    .map(
      (evt, index) => `
      <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="${(index % 3) * 100}">
        <article class="event-card h-100">
          <div class="event-card-bg" style="background-image: url('${evt.image}');"></div>
          <div class="event-card-overlay"></div>
          <div class="event-card-content">
            <div class="event-icon-badge"><i class="bi ${evt.icon}"></i></div>
            <h3 class="event-title">${evt.title}</h3>
            <ul class="event-meta list-unstyled">
              <li><i class="bi bi-calendar-event"></i> <span>${evt.date}</span></li>
              <li><i class="bi bi-clock"></i> <span>${evt.time}</span></li>
              <li><i class="bi bi-geo-alt"></i> <span>${evt.venue}</span></li>
            </ul>
            <p class="event-desc">${evt.description}</p>
            <div class="event-actions">
              <button type="button" class="btn btn-event-action add-calendar-btn" data-event-id="${evt.id}">
                <i class="bi bi-calendar-plus me-1"></i> Save Date
              </button>
              <a href="#venue" class="btn btn-event-action">
                <i class="bi bi-geo me-1"></i> Venue
              </a>
            </div>
          </div>
        </article>
      </div>
    `
    )
    .join("");

  grid.querySelectorAll(".add-calendar-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const evt = WEDDING_CONFIG.events.find((e) => e.id === btn.dataset.eventId);
      if (evt) downloadEventIcs(evt);
    });
  });
}

function downloadEventIcs(evt) {
  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ManojSakshiWedding//RoyalInvitation//EN",
    "BEGIN:VEVENT",
    `UID:${evt.id}-manojsakshi@wedding2026`,
    `DTSTAMP:20260101T000000Z`,
    `DTSTART:${evt.icsStart}`,
    `DTEND:${evt.icsEnd}`,
    `SUMMARY:${evt.title} - ${WEDDING_CONFIG.coupleTitleShort}`,
    `DESCRIPTION:${evt.description}`,
    `LOCATION:${evt.venue} (${WEDDING_CONFIG.venueAddress})`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  triggerBlobDownload(blob, `Manoj-Sakshi-${evt.id}.ics`);
  showToast(`Saved "${evt.title}" to your calendar!`);
}

/* ============================================================================
   8. MASONRY GALLERY & FULL-SCREEN LIGHTBOX
   ============================================================================ */
function renderGallery(filter = "all") {
  const container = document.getElementById("masonryGallery");
  if (!container) return;

  AppState.activeFilter = filter;
  AppState.filteredGallery =
    filter === "all"
      ? [...WEDDING_CONFIG.gallery]
      : WEDDING_CONFIG.gallery.filter((item) => item.category === filter);

  container.innerHTML = AppState.filteredGallery
    .map(
      (item, idx) => `
      <div class="masonry-item" tabindex="0" role="button" aria-label="View ${item.caption}" data-gallery-idx="${idx}">
        <img src="${item.src}" alt="${item.caption}" loading="lazy" />
        <span class="masonry-zoom-badge" aria-hidden="true"><i class="bi bi-arrows-angle-expand"></i></span>
        <div class="masonry-overlay">
          <span class="masonry-category">${item.categoryLabel}</span>
          <h4 class="masonry-caption mb-0">${item.caption}</h4>
        </div>
      </div>
    `
    )
    .join("");

  container.querySelectorAll(".masonry-item").forEach((el) => {
    const open = () => openLightbox(Number(el.dataset.galleryIdx));
    el.addEventListener("click", open);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

function initGalleryAndLightbox() {
  renderGallery("all");

  document.querySelectorAll(".gallery-filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".gallery-filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderGallery(btn.dataset.filter || "all");
    });
  });

  const prevBtn = document.getElementById("lightboxPrevBtn");
  const nextBtn = document.getElementById("lightboxNextBtn");
  const fsBtn = document.getElementById("lightboxFullscreenBtn");
  const modalEl = document.getElementById("galleryLightboxModal");

  if (prevBtn) prevBtn.addEventListener("click", () => stepLightbox(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => stepLightbox(1));

  if (fsBtn && modalEl) {
    fsBtn.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        modalEl.requestFullscreen?.().catch(() => { });
      } else {
        document.exitFullscreen?.().catch(() => { });
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!modalEl || !modalEl.classList.contains("show")) return;
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });
}

function openLightbox(index) {
  const modalEl = document.getElementById("galleryLightboxModal");
  if (!modalEl || typeof bootstrap === "undefined") return;

  AppState.currentLightboxIndex = index;
  updateLightboxSlide();
  const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
  modal.show();
}

function stepLightbox(delta) {
  const total = AppState.filteredGallery.length;
  if (!total) return;
  AppState.currentLightboxIndex = (AppState.currentLightboxIndex + delta + total) % total;
  updateLightboxSlide();
}

function updateLightboxSlide() {
  const item = AppState.filteredGallery[AppState.currentLightboxIndex];
  const imgEl = document.getElementById("lightboxImg");
  const capEl = document.getElementById("lightboxCaption");
  const cntEl = document.getElementById("lightboxCounter");
  if (!item || !imgEl) return;

  imgEl.style.opacity = "0";
  setTimeout(() => {
    imgEl.src = item.src;
    imgEl.alt = item.caption;
    if (capEl) capEl.textContent = item.caption;
    if (cntEl) cntEl.textContent = `${AppState.currentLightboxIndex + 1} / ${AppState.filteredGallery.length}`;
    imgEl.style.opacity = "1";
  }, 140);
}

/* ============================================================================
   9. BACKGROUND WEDDING MUSIC PLAYER (WITH WEB AUDIO FALLBACK)
   ============================================================================ */
function initMusicPlayer() {
  document.querySelectorAll(".music-sync-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleWeddingMusic(!AppState.isMusicPlaying);
    });
  });
  syncMusicUI();
}

function toggleWeddingMusic(shouldPlay) {
  const audioEl = document.getElementById("weddingAudio");

  if (shouldPlay) {
    if (audioEl) {
      audioEl.volume = 0.45;
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            AppState.isMusicPlaying = true;
            AppState.usingSynthFallback = false;
            syncMusicUI();
          })
          .catch(() => {
            startWebAudioRagaFallback();
          });
        return;
      }
    }
    startWebAudioRagaFallback();
  } else {
    if (audioEl && !audioEl.paused) {
      audioEl.pause();
    }
    stopWebAudioRagaFallback();
    AppState.isMusicPlaying = false;
    syncMusicUI();
  }
}

function startWebAudioRagaFallback() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!AppState.audioCtx) {
      AppState.audioCtx = new AudioCtx();
    }
    if (AppState.audioCtx.state === "suspended") {
      AppState.audioCtx.resume();
    }

    stopWebAudioRagaFallback();
    AppState.usingSynthFallback = true;
    AppState.isMusicPlaying = true;
    syncMusicUI();

    const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33];
    let step = 0;
    const playNote = () => {
      if (!AppState.isMusicPlaying || !AppState.audioCtx) return;
      const now = AppState.audioCtx.currentTime;
      const osc = AppState.audioCtx.createOscillator();
      const gain = AppState.audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(scale[step % scale.length], now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.06, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.4);
      osc.connect(gain);
      gain.connect(AppState.audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.45);
      step += (step % 3 === 0 ? 2 : 1);
    };

    playNote();
    AppState.synthTimerId = setInterval(playNote, 950);
  } catch (_err) {
    AppState.isMusicPlaying = false;
    syncMusicUI();
  }
}

function stopWebAudioRagaFallback() {
  if (AppState.synthTimerId) {
    clearInterval(AppState.synthTimerId);
    AppState.synthTimerId = null;
  }
}

function syncMusicUI() {
  const playing = AppState.isMusicPlaying;
  const floatingBtn = document.getElementById("floatingMusicBtn");
  const floatingStatus = document.getElementById("floatingMusicStatus");
  const heroIcon = document.getElementById("heroMusicIcon");
  const heroLabel = document.getElementById("heroMusicLabel");

  document.querySelectorAll(".btn-nav-icon.music-sync-btn").forEach((btn) => {
    btn.classList.toggle("playing", playing);
  });

  if (floatingBtn) floatingBtn.classList.toggle("playing", playing);
  if (floatingStatus) floatingStatus.textContent = playing ? "Music: ON" : "Music: OFF";

  if (heroIcon) {
    heroIcon.className = playing ? "bi bi-volume-up-fill me-2" : "bi bi-volume-mute-fill me-2";
  }
  if (heroLabel) {
    heroLabel.textContent = playing ? "Music: ON" : "Music: OFF";
  }
}

/* ============================================================================
   10. WHATSAPP SHARE, COPY LINK & REAL CLIENT-SIDE PDF INVITATION GENERATOR
   ============================================================================ */
function initShareAndPdfFeatures() {
  const whatsappBtn = document.getElementById("whatsappShareBtn");
  const copyBtn = document.getElementById("copyLinkBtn");
  const pdfBtn = document.getElementById("downloadPdfBtn");

  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", () => {
      const shareUrl = window.location.href;
      const text = [
        `✨ *Royal Wedding Invitation* ✨`,
        ``,
        `With the blessings of our elders and the love of our families, we joyfully invite you to celebrate the wedding of *${WEDDING_CONFIG.coupleTitleFull}*!`,
        ``,
        `📅 *Date:* ${WEDDING_CONFIG.weddingDateDisplay}`,
        `📍 *Venue:* ${WEDDING_CONFIG.venueName}`,
        ``,
        `Open your royal invitation here: ${shareUrl}`
      ].join("\n");

      const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const url = window.location.href;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(url);
        } else {
          const temp = document.createElement("textarea");
          temp.value = url;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        showToast("Invitation link copied to clipboard!");
      } catch (_err) {
        showToast("Please copy the link from your browser address bar.");
      }
    });
  }

  if (pdfBtn) {
    pdfBtn.addEventListener("click", () => {
      generateRoyalInvitationPdf();
      showToast("Downloading Manoj & Sakshi Wedding Invitation PDF...");
    });
  }
}

/**
 * Generates a crisp, self-contained valid PDF 1.4 Royal Wedding Invitation Card
 * directly in the browser without external PDF libraries.
 */
function generateRoyalInvitationPdf() {
  const sanitize = (str) =>
    String(str)
      .replace(/[^\x20-\x7E]/g, " ")
      .replace(/\\/g, "\\\\")
      .replace(/\(/g, "\\(")
      .replace(/\)/g, "\\)")
      .trim();

  const lines = [];
  // Page background: Ivory (#FDF8F2)
  lines.push("0.992 0.973 0.949 rg 0 0 595 842 re f");
  // Outer Royal Maroon Border (#5B0E1D)
  lines.push("0.357 0.055 0.114 RG 6 w 24 24 547 794 re S");
  // Inner Champagne Gold Border (#D4AF37)
  lines.push("0.831 0.686 0.216 RG 2 w 36 36 523 770 re S");
  // Header Maroon Banner
  lines.push("0.357 0.055 0.114 rg 50 700 495 86 re f");

  const addCenteredText = (text, y, size, fontKey, r, g, b) => {
    const clean = sanitize(text);
    const approxWidth = clean.length * size * 0.48;
    const x = Math.max(55, Math.round((595 - approxWidth) / 2));
    lines.push(`BT /${fontKey} ${size} Tf ${r} ${g} ${b} rg ${x} ${y} Td (${clean}) Tj ET`);
  };

  addCenteredText("SHUBH VIVAH - ROYAL WEDDING INVITATION", 752, 13, "F2", 0.953, 0.886, 0.702);
  addCenteredText("Together With Their Families", 720, 12, "F3", 0.992, 0.973, 0.949);

  addCenteredText("Manoj Prajapati  &  Sakshi Prajapati", 648, 22, "F2", 0.357, 0.055, 0.114);
  addCenteredText("29 JANUARY 2026", 614, 15, "F2", 0.608, 0.459, 0.11);

  // Decorative Gold Divider
  lines.push("0.831 0.686 0.216 RG 1.5 w 120 596 m 475 596 l S");

  addCenteredText("With the blessings of our elders and the love of our families,", 562, 12, "F3", 0.173, 0.071, 0.09);
  addCenteredText("we joyfully invite you to celebrate the wedding of Manoj & Sakshi.", 544, 12, "F3", 0.173, 0.071, 0.09);
  addCenteredText("Your presence and blessings will make our special day even more memorable.", 522, 12, "F3", 0.173, 0.071, 0.09);

  lines.push("0.831 0.686 0.216 RG 1.2 w 120 500 m 475 500 l S");
  addCenteredText("WEDDING CELEBRATIONS", 470, 14, "F2", 0.357, 0.055, 0.114);

  let yPos = 438;
  WEDDING_CONFIG.events.forEach((evt) => {
    const line = `${evt.title}  |  ${evt.date}  |  ${evt.time}`;
    addCenteredText(line, yPos, 10.5, "F1", 0.22, 0.1, 0.12);
    yPos -= 24;
  });

  lines.push("0.831 0.686 0.216 RG 1.2 w 120 278 m 475 278 l S");
  addCenteredText("WEDDING VENUE", 248, 13, "F2", 0.357, 0.055, 0.114);
  addCenteredText(WEDDING_CONFIG.venueName, 224, 12, "F2", 0.608, 0.459, 0.11);
  addCenteredText(WEDDING_CONFIG.venueAddress, 202, 10, "F1", 0.25, 0.12, 0.14);
  addCenteredText(`Concierge: ${WEDDING_CONFIG.venueContact}`, 182, 10, "F1", 0.25, 0.12, 0.14);

  addCenteredText("With Warm Regards - Prajapati Families", 104, 13, "F3", 0.357, 0.055, 0.114);
  addCenteredText("We look forward to celebrating with you!", 80, 10.5, "F1", 0.45, 0.3, 0.33);

  const streamContent = lines.join("\n");
  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R /F3 7 0 R >> >> >> endobj",
    `4 0 obj << /Length ${streamContent.length} >> stream\n${streamContent}\nendstream endobj`,
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
    "6 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Times-Bold >> endobj",
    "7 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Times-Italic >> endobj"
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj + "\n";
  }
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: "application/pdf" });
  triggerBlobDownload(blob, "Manoj-Sakshi-Wedding-Invitation.pdf");
}

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/* ============================================================================
   11. RSVP FORM VALIDATION, SUBMISSION & FUTURE BACKEND HOOK
   ============================================================================ */
function initRsvpForm() {
  const form = document.getElementById("rsvpForm");
  const successBox = document.getElementById("rsvpSuccessBox");
  const successText = document.getElementById("rsvpSuccessText");
  const resetBtn = document.getElementById("rsvpResetBtn");
  if (!form) return;

  const nameInput = document.getElementById("rsvpName");
  const phoneInput = document.getElementById("rsvpPhone");
  const guestsSelect = document.getElementById("rsvpGuests");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let isValid = true;

    const nameVal = nameInput.value.trim();
    if (nameVal.length < 2) {
      nameInput.classList.add("is-invalid");
      isValid = false;
    } else {
      nameInput.classList.remove("is-invalid");
      nameInput.classList.add("is-valid");
    }

    const digitsOnly = phoneInput.value.replace(/[\s\-()+]/g, "");
    if (!/^\d{10,15}$/.test(digitsOnly)) {
      phoneInput.classList.add("is-invalid");
      isValid = false;
    } else {
      phoneInput.classList.remove("is-invalid");
      phoneInput.classList.add("is-valid");
    }

    if (!guestsSelect.value) {
      guestsSelect.classList.add("is-invalid");
      isValid = false;
    } else {
      guestsSelect.classList.remove("is-invalid");
      guestsSelect.classList.add("is-valid");
    }

    if (!isValid) {
      showToast("Please complete the highlighted RSVP fields.");
      return;
    }

    const statusChecked = form.querySelector('input[name="attendingStatus"]:checked');
    const payload = {
      guestName: nameVal,
      mobileNumber: phoneInput.value.trim(),
      guestCount: guestsSelect.value,
      attendingStatus: statusChecked ? statusChecked.value : "Attending",
      blessings: document.getElementById("rsvpBlessings").value.trim(),
      submittedAt: new Date().toISOString()
    };

    await submitRsvpToBackend(payload);

    form.classList.add("d-none");
    if (successBox && successText) {
      successText.textContent =
        payload.attendingStatus === "Attending"
          ? `Thank you, ${payload.guestName}! Your RSVP for ${payload.guestCount} guest(s) has been joyfully recorded. We eagerly await welcoming you!`
          : `Thank you, ${payload.guestName}, for letting us know. Your warm wishes mean the world to Manoj & Sakshi!`;
      successBox.classList.remove("d-none");
    }
    showToast("RSVP confirmed with love!");
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      form.reset();
      form.querySelectorAll(".is-valid, .is-invalid").forEach((el) => {
        el.classList.remove("is-valid", "is-invalid");
      });
      if (successBox) successBox.classList.add("d-none");
      form.classList.remove("d-none");
    });
  }
}

/**
 * Sends a notification email (From: WEDDING_CONFIG.fromEmail -> To: WEDDING_CONFIG.toEmail).
 * Uses EmailJS when Service/Template/PublicKey are configured; falls back to FormSubmit over HTTP/HTTPS.
 * Fails silently in offline/file:// mode so guest experience is never blocked.
 */
async function sendEmailNotification(subject, data) {
  const {
    fromEmail,
    toEmail,
    emailJsPublicKey,
    emailJsServiceId,
    emailJsTemplateId,
    emailNotificationEndpoint
  } = WEDDING_CONFIG;

  const formattedDetails = Object.entries(data)
    .map(([key, val]) => `${key}: ${val || "-"}`)
    .join("\n");

  // 1. Primary: EmailJS (sends FROM & TO pragneshprajapati1124@gmail.com)
  if (
    emailJsPublicKey &&
    emailJsServiceId &&
    emailJsTemplateId &&
    typeof emailjs !== "undefined"
  ) {
    try {
      emailjs.init({ publicKey: emailJsPublicKey });
      await emailjs.send(emailJsServiceId, emailJsTemplateId, {
        from_email: fromEmail,
        to_email: toEmail,
        reply_to: fromEmail,
        subject,
        visitor_name: data.visitorName || data.guestName || "",
        visited_at: data.visitedAt || data.submittedAt || new Date().toLocaleString("en-IN"),
        message: formattedDetails,
        ...data
      });
      return;
    } catch (_err) {
      // Fall through silently
    }
  }

  // 2. Fallback: FormSubmit AJAX when hosted over HTTP/HTTPS
  if (!emailNotificationEndpoint || window.location.protocol === "file:") return;

  try {
    await fetch(emailNotificationEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        _subject: subject,
        _replyto: fromEmail,
        _template: "table",
        _captcha: "false",
        fromEmail,
        toEmail,
        ...data
      })
    });
  } catch (_err) {
    // Non-blocking: ignore network/offline errors
  }
}

/**
 * Clean async hook ready for future REST API / Google Sheets / Firebase integration.
 */
async function submitRsvpToBackend(payload) {
  try {
    const existing = JSON.parse(localStorage.getItem("manoj_sakshi_rsvps") || "[]");
    existing.push(payload);
    localStorage.setItem("manoj_sakshi_rsvps", JSON.stringify(existing));
  } catch (_err) {
    // Ignore storage restriction errors in private browsing
  }

  if (WEDDING_CONFIG.rsvpEndpointUrl) {
    await sendEmailNotification(`Wedding RSVP from ${payload.guestName}`, payload);
  }
}

/* ============================================================================
   12. NAVBAR SCROLL, SCROLL-TO-TOP & GSAP / AOS ANIMATIONS
   ============================================================================ */
function initScrollAndNav() {
  const navbar = document.getElementById("mainNavbar");
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const navCollapse = document.getElementById("navbarNavContent");
  const navLinks = document.querySelectorAll("#mainNavbar .nav-link");
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    if (navbar) navbar.classList.toggle("scrolled", y > 50);
    if (scrollTopBtn) scrollTopBtn.classList.toggle("visible", y > 420);

    // Active nav-link tracking
    let currentId = "hero";
    for (const sec of sections) {
      if (y >= sec.offsetTop - 160) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      const target = link.getAttribute("href")?.replace("#", "");
      link.classList.toggle("active", target === currentId);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Auto-collapse mobile navbar when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapse && navCollapse.classList.contains("show") && typeof bootstrap !== "undefined") {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });
}

function initAnimations() {
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 850,
      easing: "ease-out-cubic",
      once: true,
      offset: 60
    });
  }

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    // Hero background smooth parallax
    gsap.to("#heroParallaxBg", {
      yPercent: 18,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    // Love Story vertical timeline progress fill
    gsap.to("#timelineProgress", {
      height: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: "#loveTimeline",
        start: "top 72%",
        end: "bottom 75%",
        scrub: true
      }
    });
  }
}

function runHeroEntranceAnimations() {
  if (typeof gsap === "undefined") return;
  gsap.from(".gs-hero-reveal", {
    y: 28,
    opacity: 0,
    duration: 0.9,
    stagger: 0.14,
    ease: "power3.out",
    clearProps: "transform,opacity"
  });
}

/* ============================================================================
   13. TOAST HELPER
   ============================================================================ */
function showToast(message) {
  const toastEl = document.getElementById("royalToast");
  const msgEl = document.getElementById("royalToastMessage");
  if (!toastEl || !msgEl || typeof bootstrap === "undefined") return;
  msgEl.textContent = message;
  bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3200 }).show();
}

/* ============================================================================
   14. BOOTSTRAP APPLICATION ON DOM READY
   ============================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  hydrateWeddingConfig();
  initPreloaderAndEnvelope();
  spawnPetals("openingPetalsLayer", 18);
  spawnPetals("heroPetalsLayer", 16);
  startSparklesCanvas("openingParticlesCanvas", 48, "243, 226, 179");
  startSparklesCanvas("globalSparklesCanvas", 32, "212, 175, 55");
  initCountdownTimer();
  renderWeddingEvents();
  initGalleryAndLightbox();
  initMusicPlayer();
  initShareAndPdfFeatures();
  initRsvpForm();
  initScrollAndNav();
  initAnimations();
});
