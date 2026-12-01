/* ==========================================================================
   SwiftBus - Bus Hire / Group Charter Quote Calculator
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  SwiftApp.initPage('hire');
  const user = SwiftStore.getCurrentUser();
  const today = new Date().toISOString().split('T')[0];

  const dateInp = document.getElementById('hire-date');
  dateInp.value = today;
  dateInp.min = today;
  if (user) {
    document.getElementById('hire-name').value = user.name;
    document.getElementById('hire-phone').value = user.mobile;
  }

  function calcQuote() {
    const days = Math.max(1, Number(document.getElementById('hire-days').value || 1));
    const km = Math.max(50, Number(document.getElementById('hire-km').value || 50));
    const [vehicleType, rateStr] = document.getElementById('hire-vehicle').value.split('|');
    const rate = Number(rateStr);
    const baseKmCost = km * rate;
    const driverAllowance = days * 800;
    const total = baseKmCost + driverAllowance;

    document.getElementById('hire-quote-preview').innerHTML = `
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>Distance Charge (${km} km × ${SwiftApp.formatMoney(rate)}/km)</span><span>${SwiftApp.formatMoney(baseKmCost)}</span></div>
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>Driver Allowance (${days} day/s × ${SwiftApp.formatMoney(800)})</span><span>${SwiftApp.formatMoney(driverAllowance)}</span></div>
      <div style="display:flex;justify-content:space-between;font-size:1.15rem;font-weight:800;border-top:1px solid var(--border);padding-top:8px;margin-top:6px;">
        <span>Estimated Charter Cost</span><span class="text-primary">${SwiftApp.formatMoney(total)}</span>
      </div>
    `;
    return { vehicleType, days, total };
  }

  function renderRecentQuotes() {
    const quotes = SwiftStore.get().busHireQuotes || [];
    document.getElementById('hire-recent-list').innerHTML = quotes.length
      ? quotes.slice(0, 4).map((q) => `
          <div style="padding:10px 0;border-bottom:1px solid var(--border);font-size:0.88rem;">
            <div style="display:flex;justify-content:space-between;">
              <strong>${q.id}: ${SwiftApp.escapeHtml(q.from)} → ${SwiftApp.escapeHtml(q.to)}</strong>
              <span class="badge ${q.status === 'Approved' ? 'badge-success' : 'badge-warning'}">${q.status}</span>
            </div>
            <div class="text-muted">${SwiftApp.escapeHtml(q.vehicleType)} • ${q.days} days • <strong>${SwiftApp.formatMoney(q.estimatedCost)}</strong></div>
          </div>
        `).join('')
      : '<p class="text-muted">No charter requests submitted yet.</p>';
  }

  ['hire-days', 'hire-km', 'hire-vehicle'].forEach((id) => {
    document.getElementById(id).addEventListener('input', calcQuote);
    document.getElementById(id).addEventListener('change', calcQuote);
  });

  document.getElementById('bus-hire-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const { vehicleType, days, total } = calcQuote();
    const quote = {
      id: 'HIRE-' + Math.floor(1000 + Math.random() * 9000),
      userId: user ? user.id : 'guest',
      contactName: document.getElementById('hire-name').value.trim(),
      phone: document.getElementById('hire-phone').value.trim(),
      from: document.getElementById('hire-from').value.trim(),
      to: document.getElementById('hire-to').value.trim(),
      startDate: document.getElementById('hire-date').value,
      days,
      vehicleType,
      passengers: Number(document.getElementById('hire-pax').value),
      estimatedKm: Number(document.getElementById('hire-km').value),
      estimatedCost: total,
      purpose: document.getElementById('hire-purpose').value,
      status: 'Pending Review',
      createdAt: new Date().toISOString()
    };

    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
    fetch('/api/charter-quotes/', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {'Content-Type': 'application/json', ...(csrfToken ? {'X-CSRFToken': csrfToken} : {})},
      body: JSON.stringify({
        contact_name: quote.contactName,
        contact_phone: quote.phone,
        vehicle_type: quote.vehicleType,
        pickup_city: quote.from,
        destination_city: quote.to,
        days: quote.days,
        distance_km: quote.estimatedKm || 500,
        estimated_cost: quote.estimatedCost
      })
    }).then(async (response) => {
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not submit quote');
      SwiftStore.update((s) => {
        if (!s.busHireQuotes) s.busHireQuotes = [];
        s.busHireQuotes.unshift({...quote, id: `HIRE-${result.quote.id}`});
      });
      SwiftApp.showToast(`Charter quote HIRE-${result.quote.id} submitted!`, 'success');
      renderRecentQuotes();
    }).catch((error) => SwiftApp.showToast(error.message, 'error'));
  });

  calcQuote();
  renderRecentQuotes();
});
