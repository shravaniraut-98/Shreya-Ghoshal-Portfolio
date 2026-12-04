/**
 * Shreya Ghoshal — Unofficial Fan Archive
 * Shared UI chrome, accessible dialogs, and data-driven rendering.
 */

(function () {
  "use strict";

  const data = window.SITE_DATA || {};
  const navItems = [
    { label: "Home", href: "index.html", key: "home" },
    { label: "About", href: "about.html", key: "about" },
    { label: "Gallery", href: "gallery.html", key: "gallery" }
  ];

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getActivePage() {
    return document.body.dataset.page || "home";
  }

  function renderHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const active = getActivePage();
    const artistName = escapeHtml(data.site?.artistName || "Shreya Ghoshal");
    const subtitle = escapeHtml(data.site?.wordmarkSubtitle || "");
    const subtitleHtml = subtitle ? `<span class="brand__tag">${subtitle}</span>` : "";

    const drawerLinks = navItems
      .map((item) => {
        const current = item.key === active ? ' aria-current="page"' : "";
        return `<li><a href="${item.href}"${current}>${escapeHtml(item.label)}</a></li>`;
      })
      .join("");

    header.innerHTML = `
      <div class="container header-inner">
        <a class="brand" href="index.html">
          <span class="brand__name">${artistName}</span>
          ${subtitleHtml}
        </a>
        <button
          type="button"
          class="menu-toggle"
          id="menu-toggle-btn"
          aria-label="Open navigation menu"
          aria-haspopup="dialog"
          aria-controls="mobile-nav-drawer"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>
      <dialog id="mobile-nav-drawer" class="nav-drawer" closedby="any" aria-labelledby="drawer-title">
        <div class="nav-drawer__top">
          <h1 id="drawer-title" class="brand__name" style="margin:0; font-size:1.35rem;">${artistName}</h1>
          <button
            type="button"
            class="nav-drawer__close"
            id="drawer-close-btn"
            aria-label="Close navigation menu"
            autofocus
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          <ul class="nav-drawer__list">${drawerLinks}</ul>
        </nav>
      </dialog>
    `;

    const drawer = document.getElementById("mobile-nav-drawer");
    const openBtn = document.getElementById("menu-toggle-btn");
    const closeBtn = document.getElementById("drawer-close-btn");

    if (openBtn && drawer) {
      openBtn.addEventListener("click", () => drawer.showModal());
    }
    if (closeBtn && drawer) {
      closeBtn.addEventListener("click", () => drawer.close());
    }

    if (header.classList.contains("is-overlay")) {
      const onScroll = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 40);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const artistName = escapeHtml(data.site?.artistName || "Shreya Ghoshal");
    const year = escapeHtml(data.site?.copyrightYear || "2026");
    const holder = escapeHtml(data.site?.copyrightHolder || "Shreya Ghoshal Fan Archive");
    const notice = escapeHtml(
      data.site?.fanNotice || "Unofficial fan project — not affiliated with Shreya Ghoshal or her management."
    );

    const footerLinks = navItems
      .map((item) => `<li><a href="${item.href}">${escapeHtml(item.label)}</a></li>`)
      .join("");

    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <p class="brand__name" style="margin:0 0 0.5rem;">${artistName}</p>
            <p style="color: var(--text-ivory-muted); max-width: 38ch; margin: 0;">
              An independent, fan-curated archive celebrating the voice, classical roots, and multilingual repertoire of Shreya Ghoshal.
            </p>
          </div>
          <div>
            <h2 class="footer-heading">Explore</h2>
            <ul class="footer-nav">${footerLinks}</ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; ${year} ${holder}. Original copy &amp; curation.</span>
          <span class="fan-notice">Unofficial fan project</span>
        </div>
        <p style="margin: 0.75rem 0 0; font-size: 0.8rem; color: var(--text-ivory-muted);">${notice}</p>
        <p class="developer-credit">Developed by <a href="https://dypcoeiincubationcentre.com" target="_blank" rel="noopener noreferrer">DYPCOEI Incubation center</a> | shravani raut</p>
      </div>
    `;
  }

  /**
   * Light-dismiss fallback for browsers without <dialog closedby="any">.
   */
  function initClosedByFallback() {
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e, dialog)) {
          dialog.close();
        }
      });
    }
  }

  function initHomePage() {
    // 1. Optional verified stats
    const statsSection = document.getElementById("home-stats-section");
    const statsContainer = document.getElementById("home-stats-grid");
    const stats = Array.isArray(data.stats) ? data.stats : [];
    if (statsSection && statsContainer) {
      if (stats.length === 0) {
        statsSection.hidden = true;
      } else {
        statsSection.hidden = false;
        statsContainer.innerHTML = stats
          .map(
            (s) => `
            <div class="stat-item">
              <div class="stat-item__value">${escapeHtml(s.value)}</div>
              <div class="stat-item__label">${escapeHtml(s.label)}</div>
              ${s.source ? `<div class="stat-item__source">${escapeHtml(s.source)}</div>` : ""}
            </div>
          `
          )
          .join("");
      }
    }

    // 2. Featured gallery strip
    const strip = document.getElementById("home-gallery-strip");
    if (strip) {
      const featured = (data.gallery || []).filter((g) => g.featured).slice(0, 3);
      strip.innerHTML = featured
        .map(
          (item) => `
          <figure class="gallery-card">
            <a href="gallery.html" class="gallery-card__trigger" aria-label="View ${escapeHtml(item.caption)} in Gallery">
              <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy" decoding="async" />
              <figcaption class="gallery-card__meta">
                <span class="gallery-card__caption">${escapeHtml(item.caption)}</span>
                <span class="gallery-card__credit">${escapeHtml(item.credit)}</span>
              </figcaption>
            </a>
          </figure>
        `
        )
        .join("");
    }

    // 3. Popular songs
    const songsGrid = document.getElementById("home-songs-grid");
    if (songsGrid) {
      const songs = Array.isArray(data.popularSongs) ? data.popularSongs : [];
      songsGrid.innerHTML = songs
        .map((song) => {
          const links = (song.streamingLinks || [])
            .map(
              (link) =>
                `<a class="pill-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)} <span class="external-badge" aria-label="opens in new tab">&nearr;</span></a>`
            )
            .join("");

          const embedHtml = song.embedUrl
            ? `<iframe title="${escapeHtml(song.title)} audio player" src="${escapeHtml(song.embedUrl)}" loading="lazy" style="width:100%; height:80px; border:0; border-radius:4px;"></iframe>`
            : "";

          return `
            <article class="song-card">
              <div>
                <div class="song-card__meta">${escapeHtml(song.filmOrAlbum)} &middot; ${escapeHtml(song.year)} &middot; ${escapeHtml(song.language)}</div>
                <h3 class="song-card__title">${escapeHtml(song.title)}</h3>
                <p class="song-card__note">${escapeHtml(song.note)}</p>
              </div>
              ${embedHtml}
              <div class="song-card__links">${links}</div>
            </article>
          `;
        })
        .join("");
    }
  }

  function initGalleryPage() {
    const grid = document.getElementById("gallery-grid");
    const lightbox = document.getElementById("gallery-lightbox");
    if (!grid || !lightbox) return;

    const items = Array.isArray(data.gallery) ? data.gallery : [];
    grid.innerHTML = items
      .map((item, index) => {
        const layoutClass = item.layout ? `gallery-card--${escapeHtml(item.layout)}` : "";
        return `
          <figure class="gallery-card ${layoutClass}">
            <button
              type="button"
              class="gallery-card__trigger"
              data-gallery-index="${index}"
              aria-label="Open ${escapeHtml(item.caption)} in lightbox"
            >
              <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy" decoding="async" />
              <figcaption class="gallery-card__meta">
                <span class="gallery-card__caption">${escapeHtml(item.caption)}</span>
                ${item.credit ? `<span class="gallery-card__credit">${escapeHtml(item.credit)}</span>` : ""}
              </figcaption>
            </button>
          </figure>
        `;
      })
      .join("");

    const imgEl = document.getElementById("lightbox-img");
    const captionEl = document.getElementById("lightbox-caption");
    const creditEl = document.getElementById("lightbox-credit");
    const counterEl = document.getElementById("lightbox-counter");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    const closeBtn = document.getElementById("lightbox-close");

    let currentIndex = 0;

    function showSlide(index) {
      if (items.length === 0) return;
      currentIndex = (index + items.length) % items.length;
      const item = items[currentIndex];
      imgEl.src = item.src;
      imgEl.alt = item.alt;
      captionEl.textContent = item.caption || "";
      creditEl.textContent = item.credit || "";
      counterEl.textContent = `${currentIndex + 1} / ${items.length}`;
    }

    grid.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-gallery-index]");
      if (!trigger) return;
      const idx = Number(trigger.dataset.galleryIndex);
      showSlide(idx);
      lightbox.showModal();
    });

    prevBtn?.addEventListener("click", () => showSlide(currentIndex - 1));
    nextBtn?.addEventListener("click", () => showSlide(currentIndex + 1));
    closeBtn?.addEventListener("click", () => lightbox.close());

    lightbox.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        showSlide(currentIndex - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showSlide(currentIndex + 1);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    initClosedByFallback();

    const page = getActivePage();
    if (page === "home") initHomePage();
    if (page === "gallery") initGalleryPage();
  });
})();
