/* ==========================================================================
   SwiftBus - Home Page Logic (One-Way / Round-Trip, Quick PNR, CMS Banners)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  SwiftApp.initPage('home');
  const db = SwiftStore.get();
  const today = new Date().toISOString().split('T')[0];

  const fromInput = document.getElementById('from-city');
  const toInput = document.getElementById('to-city');
  const dateInput = document.getElementById('journey-date');
  const retWrap = document.getElementById('return-date-wrap');
  const retInput = document.getElementById('return-date');
  const searchGrid = document.getElementById('home-search-grid');

  let tripType = 'oneway';

  fromInput.value = 'Bangalore';
  toInput.value = 'Hyderabad';
  dateInput.value = today;
  dateInput.min = today;
  retInput.min = today;
  searchGrid.style.gridTemplateColumns = '1fr auto 1fr 1fr auto';

  // Trip Type Pills (One Way vs Round Trip)
  document.querySelectorAll('.trip-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.trip-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      tripType = pill.dataset.triptype;
      const isRound = tripType === 'roundtrip';
      retWrap.classList.toggle('hidden', !isRound);
      retInput.required = isRound;
      searchGrid.style.gridTemplateColumns = isRound ? '1fr auto 1fr 1fr 1fr auto' : '1fr auto 1fr 1fr auto';
      if (isRound && !retInput.value) {
        const d = new Date(dateInput.value || today);
        d.setDate(d.getDate() + 2);
        retInput.value = d.toISOString().split('T')[0];
      }
    });
  });

  // Quick PNR Lookup
  document.getElementById('home-pnr-btn').addEventListener('click', () => {
    const pnr = document.getElementById('home-quick-pnr').value.trim().toUpperCase();
    if (!pnr) return SwiftApp.showToast('Enter a PNR number to check ticket', 'error');
    window.location.href = `/bookings/?pnr=${encodeURIComponent(pnr)}`;
  });

  // 1. Hero Promotional Banner Carousel
  const activeBanners = db.banners.filter((b) => b.active);
  let bannerIdx = 0;
  function renderBanner() {
    const el = document.getElementById('hero-banner-carousel');
    if (!activeBanners.length) {
      el.classList.add('hidden');
      return;
    }
    const b = activeBanners[bannerIdx % activeBanners.length];
    el.innerHTML = `
      <span class="badge badge-warning">${SwiftApp.escapeHtml(b.badge)}</span>
      <h3 style="margin:10px 0 6px;font-size:1.25rem;">${SwiftApp.escapeHtml(b.title)}</h3>
      <p style="font-size:0.9rem;color:rgba(255,255,255,0.88);margin-bottom:14px;">${SwiftApp.escapeHtml(b.subtitle)}</p>
      <a href="${SwiftApp.escapeHtml(b.ctaLink)}" class="btn btn-sm" style="background:#fff;color:var(--primary);">${SwiftApp.escapeHtml(b.ctaText)} →</a>
      <div class="banner-dots">
        ${activeBanners.map((_, idx) => `<button type="button" class="banner-dot ${idx === bannerIdx ? 'active' : ''}" data-bidx="${idx}"></button>`).join('')}
      </div>
    `;
    el.querySelectorAll('.banner-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        bannerIdx = Number(dot.dataset.bidx);
        renderBanner();
      });
    });
  }
  renderBanner();
  if (activeBanners.length > 1) {
    setInterval(() => {
      bannerIdx = (bannerIdx + 1) % activeBanners.length;
      renderBanner();
    }, 5500);
  }

  // 2. City Autocomplete & Swap
  function bindAutocomplete(inputEl, dropdownEl) {
    function showList(query) {
      const q = query.trim().toLowerCase();
      const matches = db.cities.filter((c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q));
      if (!matches.length) {
        dropdownEl.classList.add('hidden');
        return;
      }
      dropdownEl.innerHTML = matches
        .map((c) => `<div class="city-option" data-city="${SwiftApp.escapeHtml(c.name)}"><span>${SwiftApp.escapeHtml(c.name)}, ${SwiftApp.escapeHtml(c.state)}</span><strong>${SwiftApp.escapeHtml(c.code)}</strong></div>`)
        .join('');
      dropdownEl.classList.remove('hidden');
      dropdownEl.querySelectorAll('.city-option').forEach((opt) => {
        opt.addEventListener('mousedown', () => {
          inputEl.value = opt.dataset.city;
          dropdownEl.classList.add('hidden');
        });
      });
    }
    inputEl.addEventListener('focus', () => showList(inputEl.value));
    inputEl.addEventListener('input', () => showList(inputEl.value));
    inputEl.addEventListener('blur', () => setTimeout(() => dropdownEl.classList.add('hidden'), 150));
  }
  bindAutocomplete(fromInput, document.getElementById('from-dropdown'));
  bindAutocomplete(toInput, document.getElementById('to-dropdown'));

  document.getElementById('swap-cities-btn').addEventListener('click', () => {
    const tmp = fromInput.value;
    fromInput.value = toInput.value;
    toInput.value = tmp;
  });

  // 3. Recent Searches & Search Submit
  function goToSearch(from, to, date, retDate = '') {
    if (!from || !to) return SwiftApp.showToast('Please select both From and To cities', 'error');
    if (from.toLowerCase() === to.toLowerCase()) return SwiftApp.showToast('Source and destination cannot be the same', 'error');
    SwiftStore.update((state) => {
      state.recentSearches = [{ from, to, date }, ...state.recentSearches.filter((r) => !(r.from === from && r.to === to))].slice(0, 5);
    });
    const params = new URLSearchParams({ from, to, date });
    if (retDate) params.set('retDate', retDate);
    window.location.href = `/search/?${params.toString()}`;
  }

  document.getElementById('home-search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const retDate = tripType === 'roundtrip' ? retInput.value : '';
    goToSearch(fromInput.value.trim(), toInput.value.trim(), dateInput.value || today, retDate);
  });

  const recentBar = document.getElementById('recent-searches-bar');
  if (db.recentSearches.length) {
    recentBar.innerHTML = `<span class="text-muted">Recent:</span>` +
      db.recentSearches
        .map((r) => `<button type="button" class="chip-btn" data-from="${SwiftApp.escapeHtml(r.from)}" data-to="${SwiftApp.escapeHtml(r.to)}">${SwiftApp.escapeHtml(r.from)} → ${SwiftApp.escapeHtml(r.to)}</button>`)
        .join('');
    recentBar.querySelectorAll('.chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => goToSearch(btn.dataset.from, btn.dataset.to, dateInput.value || today));
    });
  }

  // 4. Special Offers
  const offersGrid = document.getElementById('home-offers-grid');
  offersGrid.innerHTML = db.coupons
    .filter((c) => c.active)
    .slice(0, 4)
    .map((c) => `
      <div class="offer-card" style="background:${c.gradient};">
        <div>
          <span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;">${SwiftApp.escapeHtml(c.category)}</span>
          <h3 style="margin:10px 0 6px;font-size:1.08rem;">${SwiftApp.escapeHtml(c.title)}</h3>
          <p style="font-size:0.84rem;opacity:0.9;">${SwiftApp.escapeHtml(c.description)}</p>
        </div>
        <div style="margin-top:14px;">
          <button type="button" class="offer-code-pill copy-code-btn" data-code="${SwiftApp.escapeHtml(c.code)}">
            <span>${SwiftApp.escapeHtml(c.code)}</span> <span>📋 Copy</span>
          </button>
        </div>
      </div>
    `)
    .join('');

  offersGrid.querySelectorAll('.copy-code-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigator.clipboard?.writeText(btn.dataset.code).catch(() => {});
      SwiftApp.showToast(`Coupon ${btn.dataset.code} copied! Apply it at checkout.`, 'success');
    });
  });

  // 5. Popular Routes
  document.getElementById('popular-routes-grid').innerHTML = db.routes
    .map((r) => `
      <div class="card route-card" data-from="${SwiftApp.escapeHtml(r.from)}" data-to="${SwiftApp.escapeHtml(r.to)}">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong style="font-size:1.05rem;">${SwiftApp.escapeHtml(r.from)} → ${SwiftApp.escapeHtml(r.to)}</strong>
          <span class="badge badge-primary">From ${SwiftApp.formatMoney(r.basePrice)}</span>
        </div>
        <div class="text-muted" style="font-size:0.85rem;">Distance: ${r.distanceKm} km • Daily AC Sleeper & Seater</div>
      </div>
    `)
    .join('');

  document.querySelectorAll('.route-card').forEach((card) => {
    card.addEventListener('click', () => goToSearch(card.dataset.from, card.dataset.to, today));
  });

  // 6. Popular Destinations
  const destThemes = [
    { city: 'Goa', tag: 'Beaches & Nightlife', bg: 'linear-gradient(180deg, rgba(15,23,42,0.1), rgba(15,23,42,0.85)), linear-gradient(135deg,#0ea5e9,#0284c7)' },
    { city: 'Jaipur', tag: 'Heritage & Palaces', bg: 'linear-gradient(180deg, rgba(15,23,42,0.1), rgba(15,23,42,0.85)), linear-gradient(135deg,#f59e0b,#b45309)' },
    { city: 'Bangalore', tag: 'Tech Hub & Gardens', bg: 'linear-gradient(180deg, rgba(15,23,42,0.1), rgba(15,23,42,0.85)), linear-gradient(135deg,#10b981,#047857)' },
    { city: 'Hyderabad', tag: 'Charminar & Cuisine', bg: 'linear-gradient(180deg, rgba(15,23,42,0.1), rgba(15,23,42,0.85)), linear-gradient(135deg,#8b5cf6,#5b21b6)' }
  ];
  document.getElementById('popular-destinations-grid').innerHTML = destThemes
    .map((d) => `
      <div class="dest-card" style="background:${d.bg};" data-dest="${d.city}">
        <div>
          <span class="badge" style="background:rgba(255,255,255,0.22);color:#fff;margin-bottom:6px;">${d.tag}</span>
          <h3 style="font-size:1.3rem;">${d.city}</h3>
          <span style="font-size:0.83rem;opacity:0.9;">Explore buses to ${d.city} →</span>
        </div>
      </div>
    `)
    .join('');
  document.querySelectorAll('.dest-card').forEach((card) => {
    card.addEventListener('click', () => {
      const dest = card.dataset.dest;
      const origin = dest === 'Bangalore' ? 'Chennai' : 'Bangalore';
      goToSearch(origin, dest, today);
    });
  });

  // 7. Featured Bus Operators
  document.getElementById('featured-operators-grid').innerHTML = db.operators
    .map((op) => `
      <div class="card" style="padding:18px;display:flex;justify-content:space-between;align-items:center;gap:12px;">
        <div>
          <div style="display:flex;align-items:center;gap:8px;">
            <strong>${SwiftApp.escapeHtml(op.name)}</strong>
            ${op.verified ? '<span class="badge badge-success">✓ Verified</span>' : ''}
          </div>
          <div class="text-muted" style="font-size:0.84rem;margin-top:4px;">${op.fleetSize} Buses • Support: ${SwiftApp.escapeHtml(op.phone)}</div>
        </div>
        <span class="rating-badge">★ ${op.rating}</span>
      </div>
    `)
    .join('');

  // 8. Testimonials
  document.getElementById('testimonials-grid').innerHTML = db.reviews
    .filter((r) => r.status === 'approved')
    .slice(0, 3)
    .map((r) => `
      <div class="card" style="padding:20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <strong>${SwiftApp.escapeHtml(r.userName)}</strong>
          <span class="rating-badge">★ ${r.rating}.0</span>
        </div>
        <p style="font-size:0.92rem;color:var(--text-secondary);">“${SwiftApp.escapeHtml(r.comment)}”</p>
        <div class="text-muted" style="font-size:0.78rem;margin-top:10px;">Verified Trip • ${SwiftApp.escapeHtml(r.date)}</div>
      </div>
    `)
    .join('');

  // 9. FAQ Accordion
  const faqList = document.getElementById('home-faq-list');
  faqList.innerHTML = db.faqs
    .map((f, idx) => `
      <div class="faq-item ${idx === 0 ? 'open' : ''}">
        <button type="button" class="faq-trigger">
          <span>${SwiftApp.escapeHtml(f.q)}</span>
          <span>${idx === 0 ? '−' : '+'}</span>
        </button>
        <div class="faq-answer">${SwiftApp.escapeHtml(f.a)}</div>
      </div>
    `)
    .join('');
  faqList.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isOpen = item.classList.toggle('open');
      btn.lastElementChild.textContent = isOpen ? '−' : '+';
    });
  });
});
