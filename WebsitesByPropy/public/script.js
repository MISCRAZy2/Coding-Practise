// script.js — shared logic for all pages
document.addEventListener('DOMContentLoaded', function () {

  /* ---------------- YEAR ---------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------- DRAWER ---------------- */
  const body = document.body;
  const hamburger = document.getElementById('hamburger');
  const hamburgerClose = document.getElementById('hamburgerClose');
  const backdrop = document.getElementById('drawerBackdrop');
  function openDrawer() {
    body.classList.add('drawer-open');
    if (hamburger) hamburger.setAttribute('aria-expanded', 'true');
  }
  function closeDrawer() {
    body.classList.remove('drawer-open');
    if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
  }
  if (hamburger) hamburger.addEventListener('click', openDrawer);
  if (hamburgerClose) hamburgerClose.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  /* ---------------- LANGUAGE SWITCH ---------------- */
  function setLang(lang) {
    localStorage.setItem('site_lang', lang);
    document.documentElement.setAttribute('lang', lang);
    const current = document.getElementById('langCurrent');
    if (current) current.textContent = lang.toUpperCase();
    const sel = document.getElementById('langSelect');
    if (sel) sel.value = lang;
  }
  window.setLang = setLang;
  const savedLang = localStorage.getItem('site_lang') || 'en';
  setLang(savedLang);

  const langSelect = document.getElementById('langSelect');
  if (langSelect) {
    langSelect.addEventListener('change', e => setLang(e.target.value));
  }

  // Mobile drop-up menu
  const drop = document.getElementById('mobileDropup');
  if (drop) {
    const trigger = document.getElementById('langTrigger');
    const menu = document.getElementById('langMenu');
    const current = document.getElementById('langCurrent');
    const options = menu ? menu.querySelectorAll('[data-lang]') : [];

    function setSelected(lang) {
      options.forEach(li =>
        li.setAttribute('aria-selected', li.dataset.lang === lang ? 'true' : 'false')
      );
      if (current) current.textContent = (lang || 'en').toUpperCase();
    }
    function open() {
      drop.classList.add('open');
      if (trigger) trigger.setAttribute('aria-expanded', 'true');
      document.addEventListener('click', onDocClick);
    }
    function close() {
      drop.classList.remove('open');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
      document.removeEventListener('click', onDocClick);
    }
    function onDocClick(e) {
      if (!drop.contains(e.target)) close();
    }
    if (trigger)
      trigger.addEventListener('click', e => {
        e.stopPropagation();
        drop.classList.contains('open') ? close() : open();
      });
    options.forEach(li =>
      li.addEventListener('click', () => {
        setLang(li.dataset.lang);
        setSelected(li.dataset.lang);
        close();
        body.classList.remove('drawer-open');
        if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
      })
    );
    setSelected(savedLang);
  }

  /* ---------------- GALLERY “Load more” ---------------- */
  const gallery = document.getElementById('gallery');
  const loadBtn = document.getElementById('loadMore');
  if (loadBtn && gallery) {
    loadBtn.addEventListener('click', () => {
      for (let i = 0; i < 2; i++) {
        const a = document.createElement('a');
        a.className = 'tile';
        a.href = '#';
        a.innerHTML = '<div class="thumb"></div><div class="caption">name</div>';
        gallery.appendChild(a);
      }
      loadBtn.disabled = true;
      loadBtn.textContent = 'No more projects';
    });
  }

  /* ---------------- FORMSPREE FORM ---------------- */
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('toast');
  const sendBtn = document.getElementById('sendBtn');

  function showToast(msg, ok = true) {
    if (!toast) return;
    toast.textContent = msg;
    toast.style.background = ok ? "#111" : "#b00020";
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }

  const FORMSPREE_ID = "xblpnwvn";
  const ENDPOINT = `https://formspree.io/f/${FORMSPREE_ID}`;

  if (form && sendBtn) {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      sendBtn.disabled = true;
      try {
        const formData = new FormData(form);
        formData.append("_replyto", form.email?.value || "");
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Accept": "application/json" },
          body: formData
        });
        if (res.ok) {
          form.reset();
          showToast("Thanks! Your message was sent.");
        } else {
          showToast("Something went wrong.", false);
        }
      } catch {
        showToast("Network error. Please try again.", false);
      } finally {
        sendBtn.disabled = false;
      }
    });
  }
});
