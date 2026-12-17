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
  weddingDateDisplay: "29 January 2027",
  weddingDateUpper: "29 JANUARY 2027",
  countdownSubtitle: "29 January 2027 • Auspicious Wedding Muhurat",
  // ISO 8601 date string (IST +05:30). If past, countdown automatically displays "Our Forever Journey Has Begun ❤️"
  weddingDateISO: "2027-01-29T19:00:00+05:30",

  // Groom Home Address
  groomVenueName: "Ratnam Bhavan Residency",
  groomVenueAddress: "Ratnam Bhavan Residency, Vadodara, Gujarat",
  groomVenueDates: "28 & 29 January 2027",
  groomVenueTiming: "29 Jan • 05:00 PM (Ghare thi Nikdse)",
  groomDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ratnam+Bhavan+Residency,22.287544,73.245864",
  groomMapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d461.46846622281976!2d73.24586421028701!3d22.287544000066536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc5006d28249f%3A0x14515837bfd6c739!2sRatnam%20Bhavan%20Residency!5e0!3m2!1sen!2sin!4v1797484043320!5m2!1sen!2sin",

  // Hasth Medap Location
  venueName: "Shiv Ashish Party Plot",
  venueAddress: "Shiv Ashish Party Plot, Vadodara, Gujarat",
  venueTiming: "29 Jan • 07:00 PM (Ratna 7 Vage)",
  venueContact: "+91 91069 34787",
  venueMapQuery: "Shiv Ashish Party Plot, Vadodara, Gujarat",
  venueDirectionsUrl: "https://maps.app.goo.gl/JNwELZBbDYWyEKhf8",
  venueMapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3690.7673914341735!2d73.2373644750093!3d22.324635242013322!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fcff648b4a285%3A0xfbe5a460c5fdf8f8!2sShiv%20Ashish%20Party%20Plot!5e0!3m2!1sen!2sin!4v1797484210879!5m2!1sen!2sin",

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

  groomEvents: [
    {
      id: "groom-ganesh-sthapna",
      side: "Groom Side",
      dayGroup: "Day 1 • 28 Jan 2027",
      title: "Ganesh Sthapna",
      icon: "bi-brightness-high-fill",
      date: "28 January 2027",
      time: "04:00 PM (Sanje 4 Vage)",
      venue: "Ratnam Bhavan Residency (Groom's Home)",
      description:
        "Invoking Lord Ganesha's divine blessings at the Groom's residence for an auspicious beginning.",
      icsStart: "20270128T160000",
      icsEnd: "20270128T170000"
    },
    {
      id: "groom-mandva-muhrat",
      side: "Groom Side",
      dayGroup: "Day 1 • 28 Jan 2027",
      title: "Mandva Muhrat",
      icon: "bi-house-heart-fill",
      date: "28 January 2027",
      time: "05:00 PM (Sanje 5 Vage)",
      venue: "Ratnam Bhavan Residency (Groom's Home)",
      description:
        "Sacred Mandap installation ritual surrounded by elders, family prayers, and traditional melodies.",
      icsStart: "20270128T170000",
      icsEnd: "20270128T183000"
    },
    {
      id: "groom-raas-garba",
      side: "Groom Side",
      dayGroup: "Day 1 • 28 Jan 2027",
      title: "Raas Garba",
      icon: "bi-music-note-list",
      date: "28 January 2027",
      time: "09:00 PM (Sanje 9 Vage)",
      venue: "Ratnam Bhavan Residency (Groom's Home)",
      description:
        "A vibrant evening of traditional dandiya, energetic garba rhythms, and joyful family celebrations.",
      icsStart: "20270128T210000",
      icsEnd: "20270128T233000"
    },
    {
      id: "groom-grah-shanti",
      side: "Groom Side",
      dayGroup: "Day 2 • 29 Jan 2027",
      title: "Grah Shanti",
      icon: "bi-sun-fill",
      date: "29 January 2027",
      time: "09:30 AM (Savare 9:30 Vage)",
      venue: "Ratnam Bhavan Residency (Groom's Home)",
      description:
        "Sacred morning havan and celestial peace prayers blessing Manoj's new chapter of life.",
      icsStart: "20270129T093000",
      icsEnd: "20270129T113000"
    },
    {
      id: "groom-bhojan",
      side: "Groom Side",
      dayGroup: "Day 2 • 29 Jan 2027",
      title: "Bhojan",
      icon: "bi-cup-hot-fill",
      date: "29 January 2027",
      time: "12:00 PM (Bapore 12 Vage)",
      venue: "Ratnam Bhavan Residency (Groom's Home)",
      description:
        "Traditional midday wedding feast served with warmth and royal hospitality for family and guests.",
      icsStart: "20270129T120000",
      icsEnd: "20270129T143000"
    },
    {
      id: "groom-jaan-prasthan",
      side: "Groom Side",
      dayGroup: "Day 2 • 29 Jan 2027",
      title: "Jaan Prasthan",
      icon: "bi-stars",
      date: "29 January 2027",
      time: "05:00 PM (Sanje 5 Vage • Ghare thi Nikdse)",
      venue: "Departs from Ratnam Bhavan Residency",
      description:
        "Royal Baraat procession departing from the Groom's residence with dhol, music, and joyous celebration.",
      icsStart: "20270129T170000",
      icsEnd: "20270129T183000"
    },
    {
      id: "groom-hasth-medap",
      side: "Groom Side",
      dayGroup: "Day 2 • 29 Jan 2027",
      title: "Hasth Medap",
      icon: "bi-hearts",
      date: "29 January 2027",
      time: "07:00 PM (Ratna 7 Vage)",
      venue: "Shiv Ashish Party Plot",
      description:
        "The sacred union of hands and Saat Phere around the holy fire uniting Manoj & Sakshi forever.",
      highlight: true,
      icsStart: "20270129T190000",
      icsEnd: "20270129T230000"
    }
  ],

  brideEvents: [
    {
      id: "bride-ganesh-sthapna",
      side: "Bride Side",
      dayGroup: "Day 1 • 28 Jan 2027",
      title: "Ganesh Sthapna",
      icon: "bi-brightness-high-fill",
      date: "28 January 2027",
      time: "05:00 PM (Sanje 5 Vage)",
      venue: "Bride's Residence",
      description:
        "Auspicious Ganesh puja at the Bride's home seeking divine grace, peace, and happiness.",
      icsStart: "20270128T170000",
      icsEnd: "20270128T180000"
    },
    {
      id: "bride-mandva-muhrat",
      side: "Bride Side",
      dayGroup: "Day 1 • 28 Jan 2027",
      title: "Mandva Muhrat",
      icon: "bi-flower1",
      date: "28 January 2027",
      time: "05:30 PM (Sanje 5:30 Vage)",
      venue: "Bride's Residence",
      description:
        "Ceremonial Mandap blessing adorned with marigold garlands, traditional songs, and family rituals.",
      icsStart: "20270128T173000",
      icsEnd: "20270128T190000"
    },
    {
      id: "bride-raas-garba",
      side: "Bride Side",
      dayGroup: "Day 1 • 28 Jan 2027",
      title: "Raas Garba",
      icon: "bi-music-note-list",
      date: "28 January 2027",
      time: "08:00 PM (Sanje 8 Vage)",
      venue: "Bride's Residence",
      description:
        "A sparkling evening of folk melodies, graceful garba circles, and unforgettable memories with loved ones.",
      icsStart: "20270128T200000",
      icsEnd: "20270128T230000"
    },
    {
      id: "bride-mosaru",
      side: "Bride Side",
      dayGroup: "Day 2 • 29 Jan 2027",
      title: "Mosaru",
      icon: "bi-gift-fill",
      date: "29 January 2027",
      time: "10:00 AM (Savare 10 Vage)",
      venue: "Bride's Residence",
      description:
        "Joyous welcome of the maternal family bearing heartfelt gifts, traditional blessings, and sweet warmth.",
      icsStart: "20270129T100000",
      icsEnd: "20270129T120000"
    },
    {
      id: "bride-grah-shanti",
      side: "Bride Side",
      dayGroup: "Day 2 • 29 Jan 2027",
      title: "Grah Shanti",
      icon: "bi-sun-fill",
      date: "29 January 2027",
      time: "01:00 PM (Bapore 1 Vage)",
      venue: "Bride's Residence",
      description:
        "Sacred Vedic prayers and blessings showering Sakshi with harmony, prosperity, and eternal joy.",
      icsStart: "20270129T130000",
      icsEnd: "20270129T150000"
    },
    {
      id: "bride-bhojan",
      side: "Bride Side",
      dayGroup: "Day 2 • 29 Jan 2027",
      title: "Bhojan",
      icon: "bi-cup-hot-fill",
      date: "29 January 2027",
      time: "06:00 PM (Sanje 6 Vage)",
      venue: "Shiv Ashish Party Plot",
      description:
        "Evening wedding banquet welcoming all guests with royal flavours before the auspicious Hasth Medap.",
      icsStart: "20270129T180000",
      icsEnd: "20270129T193000"
    },
    {
      id: "bride-hasth-medap",
      side: "Bride Side",
      dayGroup: "Day 2 • 29 Jan 2027",
      title: "Hasth Medap",
      icon: "bi-hearts",
      date: "29 January 2027",
      time: "07:00 PM (Ratna 7 Vage)",
      venue: "Shiv Ashish Party Plot",
      description:
        "The sacred union of hands and Saat Phere around the holy fire uniting Manoj & Sakshi forever.",
      highlight: true,
      icsStart: "20270129T190000",
      icsEnd: "20270129T230000"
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
    groomVenueName: WEDDING_CONFIG.groomVenueName,
    groomVenueAddress: WEDDING_CONFIG.groomVenueAddress,
    groomVenueDates: WEDDING_CONFIG.groomVenueDates,
    groomVenueTiming: WEDDING_CONFIG.groomVenueTiming,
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

  const groomDirectionsBtn = document.getElementById("groomDirectionsBtn");
  if (groomDirectionsBtn && WEDDING_CONFIG.groomDirectionsUrl) {
    groomDirectionsBtn.href = WEDDING_CONFIG.groomDirectionsUrl;
  }
  const groomMapIframe = document.getElementById("groomMapIframe");
  if (groomMapIframe && WEDDING_CONFIG.groomMapEmbedUrl) {
    groomMapIframe.src = WEDDING_CONFIG.groomMapEmbedUrl;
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

  const weddingPopupEl = document.getElementById("weddingWelcomePopupModal");
  const weddingPopupGuestEl = document.getElementById("weddingPopupGuestName");

  if (weddingPopupEl && typeof bootstrap !== "undefined") {
    weddingPopupEl.addEventListener("click", (e) => {
      if (e.target === weddingPopupEl) {
        bootstrap.Modal.getOrCreateInstance(weddingPopupEl).hide();
      }
    });
  }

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

    // Show the post-name "Welcome to the Wedding" & Mataji Blessings popup
    if (weddingPopupEl && typeof bootstrap !== "undefined") {
      if (weddingPopupGuestEl) {
        weddingPopupGuestEl.textContent = guestName ? `Dear ${guestName}` : "Dear Honoured Guest";
      }
      setTimeout(() => {
        bootstrap.Modal.getOrCreateInstance(weddingPopupEl).show();
      }, 220);
    } else if (guestName) {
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
   7. WEDDING EVENTS (GROOM & BRIDE SIDE-BY-SIDE) & CALENDAR DOWNLOAD (.ICS)
   ============================================================================ */
function buildSideEventsMarkup(eventsList) {
  let lastDay = "";
  return eventsList
    .map((evt) => {
      const dayHeader =
        evt.dayGroup && evt.dayGroup !== lastDay
          ? `
          <div class="event-day-divider">
            <span></span>
            <div class="event-day-pill">${evt.dayGroup}</div>
            <span></span>
          </div>`
          : "";
      lastDay = evt.dayGroup || lastDay;

      return `
        ${dayHeader}
        <article class="side-event-card ${evt.highlight ? "is-highlight" : ""}">
          <div class="side-event-top">
            <div class="d-flex align-items-start gap-3">
              <div class="side-event-icon"><i class="bi ${evt.icon}"></i></div>
              <div>
                <h4 class="side-event-title">${evt.title}</h4>
                <span class="side-event-time-badge">
                  <i class="bi bi-clock"></i> ${evt.time}
                </span>
              </div>
            </div>
          </div>
          <div class="side-event-meta">
            <span><i class="bi bi-calendar-event"></i> ${evt.date}</span>
            <span><i class="bi bi-geo-alt-fill"></i> ${evt.venue}</span>
          </div>
          <p class="side-event-desc">${evt.description}</p>
          <div class="side-event-actions">
            <button type="button" class="btn btn-event-action add-calendar-btn" data-event-id="${evt.id}">
              <i class="bi bi-calendar-plus me-1"></i> Save Date
            </button>
            <a href="#venue" class="btn btn-event-action">
              <i class="bi bi-geo me-1"></i> Location Map
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderWeddingEvents() {
  const groomListEl = document.getElementById("groomEventsList");
  const brideListEl = document.getElementById("brideEventsList");
  const groomCol = document.getElementById("groomEventsCol");
  const brideCol = document.getElementById("brideEventsCol");
  if (!groomListEl || !brideListEl) return;

  groomListEl.innerHTML = buildSideEventsMarkup(WEDDING_CONFIG.groomEvents);
  brideListEl.innerHTML = buildSideEventsMarkup(WEDDING_CONFIG.brideEvents);

  const allEvents = [...WEDDING_CONFIG.groomEvents, ...WEDDING_CONFIG.brideEvents];
  document.querySelectorAll(".add-calendar-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const evt = allEvents.find((e) => e.id === btn.dataset.eventId);
      if (evt) downloadEventIcs(evt);
    });
  });

  // Side filter toggle (Both Sides / Groom's Events / Bride's Events)
  const filterBtns = document.querySelectorAll(".event-side-filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const side = btn.dataset.side || "both";

      if (!groomCol || !brideCol) return;
      if (side === "groom") {
        groomCol.className = "col-lg-8 mx-auto";
        brideCol.className = "col-lg-6 d-none";
      } else if (side === "bride") {
        groomCol.className = "col-lg-6 d-none";
        brideCol.className = "col-lg-8 mx-auto";
      } else {
        groomCol.className = "col-lg-6";
        brideCol.className = "col-lg-6";
      }

      if (typeof AOS !== "undefined") {
        AOS.refresh();
      }
    });
  });
}

function downloadEventIcs(evt) {
  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ManojSakshiWedding//RoyalInvitation//EN",
    "BEGIN:VEVENT",
    `UID:${evt.id}-manojsakshi@wedding2027`,
    `DTSTAMP:20261217T000000Z`,
    `DTSTART:${evt.icsStart}`,
    `DTEND:${evt.icsEnd}`,
    `SUMMARY:${evt.title} (${evt.side}) - ${WEDDING_CONFIG.coupleTitleShort}`,
    `DESCRIPTION:${evt.description}`,
    `LOCATION:${evt.venue}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  triggerBlobDownload(blob, `Manoj-Sakshi-${evt.id}.ics`);
  showToast(`Saved "${evt.title} (${evt.side})" to your calendar!`);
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
  const groomPdfBtn = document.getElementById("downloadGroomPdfBtn");
  const bridePdfBtn = document.getElementById("downloadBridePdfBtn");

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

  if (groomPdfBtn) {
    groomPdfBtn.addEventListener("click", () => {
      generateSideInvitationPdf("groom");
      showToast("Downloading Manoj (Groom Side) Wedding Invitation PDF...");
    });
  }

  if (bridePdfBtn) {
    bridePdfBtn.addEventListener("click", () => {
      generateSideInvitationPdf("bride");
      showToast("Downloading Sakshi (Bride Side) Wedding Invitation PDF...");
    });
  }
}

/**
 * Generates a rich, royal, self-contained valid PDF 1.4 Wedding Invitation Card
 * tailored specifically for either the Groom side ("groom") or Bride side ("bride").
 */
function generateSideInvitationPdf(side = "groom") {
  const isGroom = side === "groom";
  const eventsList = isGroom ? WEDDING_CONFIG.groomEvents : WEDDING_CONFIG.brideEvents;
  const day1Events = eventsList.filter((e) => e.date.includes("28"));
  const day2Events = eventsList.filter((e) => e.date.includes("29"));

  const sanitize = (str) =>
    String(str)
      .replace(/[^\x20-\x7E]/g, " ")
      .replace(/\s+/g, " ")
      .replace(/\\/g, "\\\\")
      .replace(/\(/g, "\\(")
      .replace(/\)/g, "\\)")
      .trim();

  const estimateWidth = (text, size, fontKey) => {
    const clean = String(text);
    const boldFactor = fontKey === "F2" || fontKey === "F4" ? 1.05 : 0.98;
    let units = 0;
    for (const ch of clean) {
      if ("ilI1.,:;|!' ".includes(ch)) units += 0.3;
      else if ("MWQG@%".includes(ch)) units += 0.78;
      else if (ch >= "A" && ch <= "Z") units += 0.62;
      else if (ch >= "0" && ch <= "9") units += 0.54;
      else units += 0.48;
    }
    return units * size * boldFactor;
  };

  const lines = [];
  const setFill = (r, g, b) => `${r} ${g} ${b} rg`;
  const setStroke = (r, g, b) => `${r} ${g} ${b} RG`;

  const drawRect = (x, y, w, h, fillRgb, strokeRgb, lineWidth = 1) => {
    if (fillRgb && strokeRgb) {
      lines.push(`${setFill(...fillRgb)} ${setStroke(...strokeRgb)} ${lineWidth} w ${x} ${y} ${w} ${h} re B`);
    } else if (fillRgb) {
      lines.push(`${setFill(...fillRgb)} ${x} ${y} ${w} ${h} re f`);
    } else if (strokeRgb) {
      lines.push(`${setStroke(...strokeRgb)} ${lineWidth} w ${x} ${y} ${w} ${h} re S`);
    }
  };

  const drawDiamond = (cx, cy, r, fillRgb, strokeRgb) => {
    const cmd = strokeRgb ? "B" : "f";
    const strokePart = strokeRgb ? `${setStroke(...strokeRgb)} 0.9 w ` : "";
    lines.push(
      `${setFill(...fillRgb)} ${strokePart}${cx} ${cy + r} m ${cx + r} ${cy} l ${cx} ${cy - r} l ${cx - r} ${cy} l h ${cmd}`
    );
  };

  const addText = (text, x, y, size, fontKey, rgb) => {
    const clean = sanitize(text);
    lines.push(`BT /${fontKey} ${size} Tf ${rgb[0]} ${rgb[1]} ${rgb[2]} rg ${x.toFixed(1)} ${y.toFixed(1)} Td (${clean}) Tj ET`);
  };

  const addCenteredText = (text, y, size, fontKey, rgb, boxX = 0, boxW = 595) => {
    const clean = String(text).replace(/[^\x20-\x7E]/g, " ").replace(/\s+/g, " ").trim();
    const w = estimateWidth(clean, size, fontKey);
    const x = Math.max(boxX + 8, boxX + (boxW - w) / 2);
    addText(clean, x, y, size, fontKey, rgb);
  };

  // Palette
  const IVORY = [0.992, 0.973, 0.949];
  const CREAM_CARD = [0.988, 0.961, 0.914];
  const HIGHLIGHT_FILL = [0.984, 0.937, 0.82];
  const MAROON = [0.357, 0.055, 0.114];
  const DEEP_RED = [0.545, 0.0, 0.094];
  const GOLD = [0.831, 0.686, 0.216];
  const GOLD_LIGHT = [0.953, 0.886, 0.702];
  const GOLD_DARK = [0.608, 0.459, 0.11];
  const TEXT_DARK = [0.173, 0.071, 0.09];
  const TEXT_MUTED = [0.424, 0.302, 0.325];

  // Page background & Royal Triple Border
  drawRect(0, 0, 595, 842, IVORY, null);
  drawRect(18, 18, 559, 806, null, MAROON, 5.5);
  drawRect(28, 28, 539, 786, null, GOLD, 1.8);
  drawRect(33, 33, 529, 776, null, GOLD_DARK, 0.6);

  // Ornamental Corner Diamonds
  drawDiamond(33, 809, 6, GOLD, MAROON);
  drawDiamond(562, 809, 6, GOLD, MAROON);
  drawDiamond(33, 33, 6, GOLD, MAROON);
  drawDiamond(562, 33, 6, GOLD, MAROON);

  // Royal Header Banner
  drawRect(44, 718, 507, 80, MAROON, GOLD, 1.6);
  drawRect(49, 723, 497, 70, null, GOLD_LIGHT, 0.6);

  addCenteredText("SHUBH VIVAH  |  ROYAL WEDDING INVITATION", 772, 10.5, "F2", GOLD_LIGHT);
  addCenteredText(
    isGroom ? "GROOM SIDE INVITATION  -  VAR PAKSH" : "BRIDE SIDE INVITATION  -  KANYA PAKSH",
    750,
    13.5,
    "F2",
    IVORY
  );
  addCenteredText("Together With Their Families", 731, 10.5, "F3", GOLD_LIGHT);

  // Couple & Parents Block
  addCenteredText(
    isGroom ? "Manoj Prajapati  &  Sakshi Prajapati" : "Sakshi Prajapati  &  Manoj Prajapati",
    686,
    20,
    "F2",
    MAROON
  );
  addCenteredText(
    isGroom ? WEDDING_CONFIG.groomParents : WEDDING_CONFIG.brideParents,
    666,
    10,
    "F3",
    TEXT_MUTED
  );

  // Gold Date Ribbon
  drawRect(168, 638, 259, 20, CREAM_CARD, GOLD, 1.2);
  drawDiamond(178, 648, 3.5, GOLD_DARK, null);
  drawDiamond(417, 648, 3.5, GOLD_DARK, null);
  addCenteredText("28 & 29 JANUARY 2027", 644, 10.5, "F2", MAROON, 168, 259);

  addCenteredText(
    "With the blessings of our elders, we warmly invite you to grace every ceremony.",
    619,
    10,
    "F3",
    TEXT_DARK
  );

  // Helper to draw Day Header + Event Cards
  const drawDaySectionHeader = (label, y) => {
    drawRect(48, y, 499, 20, MAROON, GOLD, 1);
    drawDiamond(60, y + 10, 3, GOLD_LIGHT, null);
    drawDiamond(535, y + 10, 3, GOLD_LIGHT, null);
    addCenteredText(label, y + 6.5, 9.5, "F2", GOLD_LIGHT, 48, 499);
  };

  const drawEventCard = (evt, yBottom, cardH = 44) => {
    const isHl = Boolean(evt.highlight);
    drawRect(
      48,
      yBottom,
      499,
      cardH,
      isHl ? HIGHLIGHT_FILL : CREAM_CARD,
      isHl ? GOLD_DARK : GOLD,
      isHl ? 1.5 : 0.85
    );
    // Left royal accent strip
    drawRect(48, yBottom, 4.5, cardH, isHl ? DEEP_RED : MAROON, null);

    // Title
    addText(evt.title, 62, yBottom + cardH - 15, 11, "F2", isHl ? DEEP_RED : MAROON);

    // Time Badge on the right
    const cleanTime = evt.time.replace("•", "-");
    const badgeW = 224;
    const badgeH = 15;
    const badgeX = 315;
    const badgeY = yBottom + cardH - 19;
    drawRect(badgeX, badgeY, badgeW, badgeH, isHl ? DEEP_RED : MAROON, GOLD, 0.7);
    addCenteredText(cleanTime, badgeY + 4.5, 7.6, "F4", GOLD_LIGHT, badgeX, badgeW);

    // Venue line
    addText(`Venue: ${evt.venue}`, 62, yBottom + 15, 8.5, "F4", TEXT_DARK);

    // Description (clean single line)
    const maxDesc = 92;
    const desc =
      evt.description.length > maxDesc
        ? `${evt.description.slice(0, maxDesc - 3).trim()}...`
        : evt.description;
    addText(desc, 62, yBottom + 5, 7.8, "F3", TEXT_MUTED);
  };

  // DAY 1: 28 JAN 2027 (3 Events)
  drawDaySectionHeader("DAY 1  |  THURSDAY, 28 JANUARY 2027", 590);
  let cardY = 539;
  day1Events.forEach((evt) => {
    drawEventCard(evt, cardY, 44);
    cardY -= 50;
  });

  // DAY 2: 29 JAN 2027 (4 Events)
  drawDaySectionHeader("DAY 2  |  FRIDAY, 29 JANUARY 2027", 412);
  cardY = 361;
  day2Events.forEach((evt) => {
    const h = evt.highlight ? 46 : 44;
    drawEventCard(evt, cardY, h);
    cardY -= 50;
  });

  // Venue & Hospitality Summary Box
  drawRect(48, 108, 499, 92, CREAM_CARD, GOLD, 1.3);
  drawRect(48, 182, 499, 18, MAROON, GOLD, 0.9);
  addCenteredText("WEDDING LOCATIONS & FAMILY CONTACT", 187.5, 9, "F2", GOLD_LIGHT, 48, 499);

  if (isGroom) {
    addText(
      `Groom Home Address: ${WEDDING_CONFIG.groomVenueName}, Vadodara`,
      60,
      166,
      9,
      "F4",
      MAROON
    );
    addText(
      "Home Rituals (28-29 Jan) & Jaan Prasthan (29 Jan, 05:00 PM - Ghare thi Nikdse)",
      60,
      153,
      8.3,
      "F1",
      TEXT_DARK
    );
  } else {
    addText(
      "Bride Home Ceremonies: Bride's Residence (28 Jan & Morning/Afternoon 29 Jan)",
      60,
      166,
      8.8,
      "F4",
      MAROON
    );
    addText(
      "Evening Bhojan (06:00 PM) & Hasth Medap (07:00 PM) at Shiv Ashish Party Plot",
      60,
      153,
      8.3,
      "F1",
      TEXT_DARK
    );
  }

  addText(
    `Hasth Medap Venue: ${WEDDING_CONFIG.venueName}, Vadodara (29 Jan, 07:00 PM)`,
    60,
    136,
    9,
    "F4",
    DEEP_RED
  );
  addText(
    `Family Contact / RSVP: ${WEDDING_CONFIG.venueContact}  |  Digital Maps available online`,
    60,
    119,
    8.5,
    "F1",
    TEXT_MUTED
  );

  // Royal Footer
  lines.push(`${setStroke(...GOLD)} 1 w 80 94 m 515 94 l S`);
  drawDiamond(297.5, 94, 3.5, GOLD_DARK, null);
  addCenteredText("With Warm Regards  -  Prajapati Families", 72, 12.5, "F3", MAROON);
  addCenteredText(
    "Your presence and blessings are the greatest gift on our auspicious celebration.",
    53,
    8.8,
    "F1",
    TEXT_MUTED
  );

  const streamContent = lines.join("\n");
  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R /F3 7 0 R /F4 8 0 R >> >> >> endobj",
    `4 0 obj << /Length ${streamContent.length} >> stream\n${streamContent}\nendstream endobj`,
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
    "6 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Times-Bold >> endobj",
    "7 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Times-Italic >> endobj",
    "8 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj"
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
  const fileName = isGroom
    ? "Manoj-Groom-Wedding-Invitation.pdf"
    : "Sakshi-Bride-Wedding-Invitation.pdf";
  triggerBlobDownload(blob, fileName);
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
