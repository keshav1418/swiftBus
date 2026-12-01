/* ==========================================================================
   SwiftBus - Offers & Promotions Page
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  SwiftApp.initPage('offers');
  let activeCategory = 'All';

  function renderOffers() {
    const db = SwiftStore.get();
    const list = db.coupons.filter((c) => c.active && (activeCategory === 'All' || c.category === activeCategory));
    const grid = document.getElementById('offers-page-grid');

    if (!list.length) {
      grid.innerHTML = `<div class="card" style="padding:30px;text-align:center;grid-column:1/-1;">No active coupons in this category.</div>`;
      return;
    }

    grid.innerHTML = list
      .map((c) => `
        <div class="offer-card" style="background:${c.gradient};min-height:200px;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge" style="background:rgba(255,255,255,0.22);color:#fff;">${SwiftApp.escapeHtml(c.category)}</span>
              <span style="font-size:0.8rem;opacity:0.9;">Valid till ${SwiftApp.escapeHtml(c.expiry)}</span>
            </div>
            <h3 style="margin:12px 0 6px;font-size:1.3rem;">${SwiftApp.escapeHtml(c.title)}</h3>
            <p style="font-size:0.9rem;opacity:0.92;">${SwiftApp.escapeHtml(c.description)} (Min fare ${SwiftApp.formatMoney(c.minFare)})</p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;flex-wrap:wrap;gap:10px;">
            <button type="button" class="offer-code-pill copy-offer-btn" data-code="${SwiftApp.escapeHtml(c.code)}">
              <span>${SwiftApp.escapeHtml(c.code)}</span> <span>📋 Copy Code</span>
            </button>
            <a href="/search/" class="btn btn-sm" style="background:#fff;color:var(--secondary);">Book Now →</a>
          </div>
        </div>
      `)
      .join('');

    grid.querySelectorAll('.copy-offer-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigator.clipboard?.writeText(btn.dataset.code).catch(() => {});
        SwiftApp.showToast(`Copied promo code ${btn.dataset.code}!`, 'success');
      });
    });
  }

  document.getElementById('offers-filter-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    document.querySelectorAll('#offers-filter-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.cat;
    renderOffers();
  });

  document.getElementById('copy-referral-btn').addEventListener('click', () => {
    const code = document.getElementById('referral-code-input').value;
    navigator.clipboard?.writeText(code).catch(() => {});
    SwiftApp.showToast(`Referral code ${code} copied! Share with friends for ₹150 off.`, 'success');
  });

  renderOffers();
});
