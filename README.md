# Manoj ❤️ Sakshi – Royal Wedding Invitation Website

A luxury, responsive Indian wedding invitation website celebrating the wedding of **Manoj Prajapati & Sakshi Prajapati** on **29 January 2026**, built exclusively with **HTML5, Bootstrap 5.3, CSS3, Vanilla JavaScript, Bootstrap Icons, Google Fonts, AOS, and GSAP**.

## Project Structure

```text
wedding-invitation/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    ├── images/
    │   ├── bride.jpg
    │   ├── couple.jpg
    │   ├── groom.jpg
    │   ├── wedding-bg.jpg
    │   └── gallery/
    │       ├── ganesh-sthapana.jpg
    │       ├── haldi.jpg
    │       ├── mehndi.jpg
    │       ├── reception.jpg
    │       ├── sangeet.jpg
    │       ├── story-first-meeting.jpg
    │       ├── story-proposal.jpg
    │       ├── story-special-moments.jpg
    │       └── wedding-ceremony.jpg
    ├── audio/
    │   ├── wedding-music.mp3
    │   └── wedding-music.wav
    └── fonts/
```

## Key Features

- **Cinematic Opening Envelope**: Royal 3D wax-seal envelope animation (`You're Invited`), emerging invitation card (`Manoj ❤️ Sakshi`), floating petals, golden particles, and smooth curtain transition.
- **Full-Screen Royal Hero**: Parallax palace backdrop, couple portrait arch, shimmering gold typography, floating rose petals, and integrated music controls.
- **Real-Time Countdown Timer**: Live Days, Hours, Minutes, and Seconds targeting `29 January 2026`, automatically displaying `"Our Forever Journey Has Begun ❤️"` once the date has passed.
- **Couple Introduction**: Separate royal Groom & Bride profile cards with rotating golden mandala frames and an animated heart connection.
- **6 Wedding Ceremonies**: Ganesh Sthapana, Mehndi, Haldi, Sangeet, Wedding Ceremony, and Reception—each with working `.ics` calendar download and venue links.
- **Our Love Story**: Scroll-triggered vertical timeline across 5 chapters (`First Meeting`, `First Conversation`, `Special Moments`, `The Proposal`, `Forever Together`).
- **Masonry Gallery & Lightbox**: Filterable responsive masonry grid with keyboard-accessible full-screen Lightbox modal.
- **Venue & Maps**: Editable venue address, embedded Google Maps iframe, and `Get Directions` link.
- **RSVP Form**: Validated form with `Attending` / `Not Attending` toggle, `localStorage` persistence, and `submitRsvpToBackend(payload)` hook for future API integration.
- **Share & Keepsake PDF**: Working WhatsApp sharing, Copy Invitation Link, and client-side Royal Invitation PDF download (`Manoj-Sakshi-Wedding-Invitation.pdf`).
- **Music Player**: Play/Pause controls synchronized across Hero, Navbar, and Floating player, using local audio with a Web Audio API harmonic fallback and no forced autoplay before user interaction.

## How to Customize

Open `assets/js/script.js` and edit the `WEDDING_CONFIG` object at the top of the file to update:
- Couple names, parents' names, and bios
- Wedding date & ISO timestamp (`weddingDateISO`)
- Event dates, times, venues, and descriptions
- Venue name, address, contact number, and map query
- Optional `rsvpEndpointUrl` for backend form submission

## How to Run

Simply open `index.html` directly in any modern browser (Chrome, Edge, Safari, Firefox).
