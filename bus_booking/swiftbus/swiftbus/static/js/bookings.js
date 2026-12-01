/* ==========================================================================
   SwiftBus - Ticket Management, QR E-Ticket, Live SVG Route Map, Reschedule & Refunds
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  SwiftApp.initPage('bookings');
  let activeTab = 'Upcoming';
  let liveTrackTimer = null;

  const modal = document.getElementById('booking-modal');
  const modalTitle = document.getElementById('booking-modal-title');
  const modalBody = document.getElementById('booking-modal-body');

  function closeModal() {
    modal.classList.add('hidden');
    if (liveTrackTimer) {
      clearInterval(liveTrackTimer);
      liveTrackTimer = null;
    }
  }

  document.getElementById('close-booking-modal').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  function renderBookings() {
    const db = SwiftStore.get();
    const user = SwiftStore.getCurrentUser();
    let list = db.bookings.filter((b) => !user || b.userId === user.id || b.userId === 'guest');
    if (activeTab !== 'All') {
      list = list.filter((b) => {
        if (activeTab === 'Cancelled') return b.status === 'Cancelled' || b.status === 'Partially Cancelled';
        return b.status === activeTab;
      });
    }

    const container = document.getElementById('bookings-list');
    if (!list.length) {
      container.innerHTML = `<div class="card" style="padding:36px;text-align:center;">
        <h3>No ${activeTab === 'All' ? '' : activeTab} Bookings Found</h3>
        <p class="text-muted" style="margin:8px 0 16px;">Ready for your next intercity trip?</p>
        <a href="/search/" class="btn btn-primary">Search Buses</a>
      </div>`;
      return;
    }

    container.innerHTML = list
      .map((b) => {
        const badgeClass =
          b.status === 'Upcoming' ? 'badge-info' : b.status === 'Completed' ? 'badge-success' : b.status === 'Cancelled' ? 'badge-danger' : 'badge-warning';
        const activeSeats = b.passengers.filter((p) => p.status === 'Confirmed').map((p) => p.seatId).join(', ') || 'All Cancelled';
        return `
          <div class="card" style="padding:20px;margin-bottom:16px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;border-bottom:1px solid var(--border);padding-bottom:12px;margin-bottom:14px;">
              <div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <strong style="font-size:1.15rem;">${SwiftApp.escapeHtml(b.from)} → ${SwiftApp.escapeHtml(b.to)}</strong>
                  <span class="badge ${badgeClass}">${SwiftApp.escapeHtml(b.status)}</span>
                  ${b.tripInsurance ? '<span class="badge badge-success">🛡️ Insured</span>' : ''}
                  ${b.freeReschedule ? '<span class="badge badge-primo">🔄 Zero-Cancel</span>' : ''}
                </div>
                <div class="text-muted" style="font-size:0.86rem;margin-top:4px;">
                  PNR: <strong>${SwiftApp.escapeHtml(b.pnr)}</strong> • ${SwiftApp.escapeHtml(b.operatorName)} (${SwiftApp.escapeHtml(b.busName)})
                </div>
              </div>
              <div style="text-align:right;">
                <div style="font-size:1.2rem;font-weight:800;">${SwiftApp.formatMoney(b.pricing.totalPaid)}</div>
                <div class="text-muted" style="font-size:0.8rem;">Journey: ${SwiftApp.escapeHtml(b.journeyDate)} • ${SwiftApp.escapeHtml(b.departureTime)}</div>
              </div>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
              <div style="font-size:0.88rem;">
                <strong>Seats:</strong> ${SwiftApp.escapeHtml(activeSeats)} &nbsp;|&nbsp;
                <strong>Boarding:</strong> ${SwiftApp.escapeHtml(b.boardingPoint.name)} (${SwiftApp.escapeHtml(b.boardingPoint.time)})
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-outline btn-sm view-ticket-btn" data-pnr="${b.pnr}">🎫 E-Ticket & QR</button>
                <button class="btn btn-outline btn-sm view-invoice-btn" data-pnr="${b.pnr}">🧾 Tax Invoice</button>
                ${b.status === 'Upcoming' ? `<button class="btn btn-outline btn-sm track-bus-btn" data-pnr="${b.pnr}">📍 Live Track</button>` : ''}
                ${b.status === 'Upcoming' ? `<button class="btn btn-outline btn-sm resch-btn" data-pnr="${b.pnr}">📅 Reschedule</button>` : ''}
                ${b.passengers.some((p) => p.status === 'Confirmed') && b.status !== 'Completed' ? `<button class="btn btn-danger btn-sm cancel-ticket-btn" data-pnr="${b.pnr}">Cancel / Refund</button>` : ''}
              </div>
            </div>

            ${b.refunds.length ? `
              <div style="margin-top:12px;padding:10px 14px;background:var(--bg-muted);border-radius:8px;font-size:0.84rem;">
                <strong>Refund History:</strong>
                ${b.refunds.map((r) => `Seats [${r.seats.join(', ')}] — Refund ${SwiftApp.formatMoney(r.refundAmount)} (Charge: ${SwiftApp.formatMoney(r.chargeAmount)}) • <strong>${r.status}</strong> • Ref: <code>${r.refundTxnId}</code>`).join(' | ')}
              </div>
            ` : ''}
          </div>
        `;
      })
      .join('');

    container.querySelectorAll('.view-ticket-btn').forEach((btn) => btn.addEventListener('click', () => openTicketModal(btn.dataset.pnr)));
    container.querySelectorAll('.view-invoice-btn').forEach((btn) => btn.addEventListener('click', () => openInvoiceModal(btn.dataset.pnr)));
    container.querySelectorAll('.track-bus-btn').forEach((btn) => btn.addEventListener('click', () => openTrackingModal(btn.dataset.pnr)));
    container.querySelectorAll('.resch-btn').forEach((btn) => btn.addEventListener('click', () => openRescheduleModal(btn.dataset.pnr)));
    container.querySelectorAll('.cancel-ticket-btn').forEach((btn) => btn.addEventListener('click', () => openCancelModal(btn.dataset.pnr)));
  }

  function openTicketModal(pnr) {
    const db = SwiftStore.get();
    const b = db.bookings.find((x) => x.pnr === pnr);
    if (!b) return SwiftApp.showToast(`No booking found for PNR ${pnr}`, 'error');

    modalTitle.textContent = `E-Ticket — PNR ${b.pnr}`;
    modalBody.innerHTML = `
      <div class="ticket-sheet" id="printable-ticket">
        <div class="ticket-banner">
          <div>
            <div style="font-size:0.8rem;opacity:0.85;">SWIFTBUS CONFIRMED E-TICKET</div>
            <h2 style="margin:4px 0;">${SwiftApp.escapeHtml(b.from)} → ${SwiftApp.escapeHtml(b.to)}</h2>
            <div style="font-size:0.9rem;">${SwiftApp.escapeHtml(b.operatorName)} • ${SwiftApp.escapeHtml(b.busName)} (${SwiftApp.escapeHtml(b.busType)})</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:0.8rem;opacity:0.85;">PNR / BOOKING ID</div>
            <div style="font-size:1.4rem;font-weight:800;letter-spacing:1px;">${SwiftApp.escapeHtml(b.pnr)}</div>
            <div style="font-size:0.84rem;">Date: ${SwiftApp.escapeHtml(b.journeyDate)}</div>
          </div>
        </div>
        <div class="ticket-body">
          <div style="display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;margin-bottom:20px;">
            <div style="flex:1;min-width:240px;">
              <div class="grid-2" style="margin-bottom:14px;">
                <div>
                  <div class="text-muted" style="font-size:0.78rem;">BOARDING POINT</div>
                  <strong>${SwiftApp.escapeHtml(b.boardingPoint.name)} (${SwiftApp.escapeHtml(b.boardingPoint.time)})</strong>
                  <div class="text-muted" style="font-size:0.82rem;">${SwiftApp.escapeHtml(b.boardingPoint.address)}</div>
                </div>
                <div>
                  <div class="text-muted" style="font-size:0.78rem;">DROPPING POINT</div>
                  <strong>${SwiftApp.escapeHtml(b.droppingPoint.name)} (${SwiftApp.escapeHtml(b.droppingPoint.time)})</strong>
                  <div class="text-muted" style="font-size:0.82rem;">${SwiftApp.escapeHtml(b.droppingPoint.address)}</div>
                </div>
              </div>
              <div class="text-muted" style="font-size:0.84rem;">
                Contact: ${SwiftApp.escapeHtml(b.contact.mobile)} • ${SwiftApp.escapeHtml(b.contact.email)}
                ${b.gstDetails?.gstin ? `<br>GSTIN: ${SwiftApp.escapeHtml(b.gstDetails.gstin)} (${SwiftApp.escapeHtml(b.gstDetails.company)})` : ''}
              </div>
            </div>
            <div class="qr-box">
              ${SwiftApp.generateQrSvg(`SWIFTBUS|${b.pnr}|${b.from}-${b.to}|${b.journeyDate}`)}
              <span style="font-size:0.72rem;font-weight:700;">SCAN TO BOARD</span>
            </div>
          </div>

          <h4 style="margin-bottom:8px;">Passenger Details</h4>
          <table class="data-table" style="margin-bottom:18px;">
            <thead><tr><th>Seat</th><th>Passenger Name</th><th>Age / Gender</th><th>Fare</th><th>Status</th></tr></thead>
            <tbody>
              ${b.passengers.map((p) => `
                <tr>
                  <td><strong>${SwiftApp.escapeHtml(p.seatId)}</strong></td>
                  <td>${SwiftApp.escapeHtml(p.name)}</td>
                  <td>${p.age} / ${SwiftApp.escapeHtml(p.gender)}</td>
                  <td>${SwiftApp.formatMoney(p.fare)}</td>
                  <td><span class="badge ${p.status === 'Confirmed' ? 'badge-success' : 'badge-danger'}">${SwiftApp.escapeHtml(p.status)}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;background:var(--bg-muted);padding:14px;border-radius:8px;font-size:0.86rem;">
            <div>
              Base Fare: ${SwiftApp.formatMoney(b.pricing.baseFare)} + Conv. Fee: ${SwiftApp.formatMoney(b.pricing.convenienceFee)} + GST: ${SwiftApp.formatMoney(b.pricing.gst)}
              ${b.pricing.addons ? ` + Add-ons: ${SwiftApp.formatMoney(b.pricing.addons)}` : ''}
              ${b.pricing.discount ? ` − Discount: ${SwiftApp.formatMoney(b.pricing.discount)}` : ''}
            </div>
            <strong style="font-size:1.05rem;">Total Paid: ${SwiftApp.formatMoney(b.pricing.totalPaid)} (${SwiftApp.escapeHtml(b.paymentMethod)})</strong>
          </div>
        </div>
      </div>

      <div class="no-print" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px;justify-content:flex-end;">
        <button type="button" class="btn btn-outline" id="cal-ticket-btn">📅 Add to Calendar (.ics)</button>
        <button type="button" class="btn btn-outline" id="email-ticket-btn">✉️ Email Ticket</button>
        <button type="button" class="btn btn-outline" id="sms-ticket-btn">📱 SMS</button>
        <button type="button" class="btn btn-outline" id="wa-ticket-btn">💬 WhatsApp</button>
        <button type="button" class="btn btn-secondary" id="print-ticket-btn">🖨️ Print / Download PDF</button>
      </div>
    `;

    document.getElementById('cal-ticket-btn').addEventListener('click', () => SwiftApp.downloadCalendarIcs(b));
    document.getElementById('print-ticket-btn').addEventListener('click', () => window.print());
    document.getElementById('email-ticket-btn').addEventListener('click', () => SwiftApp.showToast(`E-Ticket PDF sent to ${b.contact.email}`, 'success'));
    document.getElementById('sms-ticket-btn').addEventListener('click', () => SwiftApp.showToast(`SMS confirmation sent to ${b.contact.mobile}`, 'success'));
    document.getElementById('wa-ticket-btn').addEventListener('click', () => SwiftApp.showToast(`WhatsApp ticket delivered to ${b.contact.mobile}`, 'success'));
    modal.classList.remove('hidden');
  }

  function openInvoiceModal(pnr) {
    const b = SwiftStore.get().bookings.find((x) => x.pnr === pnr);
    if (!b) return;
    modalTitle.textContent = `GST Tax Invoice — ${b.pnr}`;
    modalBody.innerHTML = `
      <div class="card" id="printable-ticket" style="padding:24px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid var(--border);padding-bottom:14px;margin-bottom:16px;">
          <div>
            <h2>SWIFTBUS TECHNOLOGIES PVT. LTD.</h2>
            <div class="text-muted" style="font-size:0.84rem;">GSTIN: 29AABCS1429B1ZS • Bengaluru, Karnataka</div>
          </div>
          <div style="text-align:right;">
            <strong>TAX INVOICE</strong><br>
            <span class="text-muted" style="font-size:0.84rem;">Invoice #: INV-${b.pnr}<br>Txn ID: ${b.transactionId}</span>
          </div>
        </div>
        <div class="grid-2" style="margin-bottom:16px;font-size:0.9rem;">
          <div><strong>Billed To:</strong><br>${SwiftApp.escapeHtml(b.passengers[0]?.name || 'Customer')}<br>${b.gstDetails?.company ? SwiftApp.escapeHtml(b.gstDetails.company) + '<br>' : ''}${b.gstDetails?.gstin ? 'Customer GSTIN: ' + SwiftApp.escapeHtml(b.gstDetails.gstin) : ''}</div>
          <div><strong>Journey Details:</strong><br>${SwiftApp.escapeHtml(b.from)} → ${SwiftApp.escapeHtml(b.to)}<br>Date: ${b.journeyDate} • Operator: ${SwiftApp.escapeHtml(b.operatorName)}</div>
        </div>
        <table class="data-table" style="margin-bottom:16px;">
          <thead><tr><th>Description</th><th>Amount</th></tr></thead>
          <tbody>
            <tr><td>Bus Ticket Base Fare (${b.passengers.length} passenger/s)</td><td>${SwiftApp.formatMoney(b.pricing.baseFare)}</td></tr>
            <tr><td>Platform Convenience Fee</td><td>${SwiftApp.formatMoney(b.pricing.convenienceFee)}</td></tr>
            <tr><td>CGST + SGST (5% SAC 996411)</td><td>${SwiftApp.formatMoney(b.pricing.gst)}</td></tr>
            ${b.pricing.addons ? `<tr><td>Insurance / Protection Add-ons</td><td>${SwiftApp.formatMoney(b.pricing.addons)}</td></tr>` : ''}
            ${b.pricing.discount ? `<tr><td>Promotional Discount</td><td class="text-success">−${SwiftApp.formatMoney(b.pricing.discount)}</td></tr>` : ''}
            <tr><td><strong>Grand Total Paid</strong></td><td><strong>${SwiftApp.formatMoney(b.pricing.totalPaid)}</strong></td></tr>
          </tbody>
        </table>
      </div>
      <div class="no-print" style="text-align:right;margin-top:16px;">
        <button type="button" class="btn btn-primary" onclick="window.print()">🖨️ Print / Save Tax Invoice PDF</button>
      </div>
    `;
    modal.classList.remove('hidden');
  }

  function openTrackingModal(pnr) {
    const b = SwiftStore.get().bookings.find((x) => x.pnr === pnr);
    if (!b) return;
    let progress = 42;

    modalTitle.textContent = `Live GPS Bus Tracking — ${b.pnr}`;
    modalBody.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
        <div>
          <strong>${SwiftApp.escapeHtml(b.busName)}</strong>
          <div class="text-muted" style="font-size:0.86rem;">${SwiftApp.escapeHtml(b.from)} → ${SwiftApp.escapeHtml(b.to)}</div>
        </div>
        <span class="badge badge-success" id="live-speed-badge">● GPS Live • 74 km/h • On Time</span>
      </div>

      <div class="live-map-svg-box">
        <svg width="100%" height="140" viewBox="0 0 600 140">
          <path d="M 50 95 C 190 20, 390 120, 550 55" stroke="#cbd5e1" stroke-width="6" fill="none" stroke-linecap="round"/>
          <path id="track-active-path" d="M 50 95 C 190 20, 390 120, 550 55" stroke="#d84e55" stroke-width="6" fill="none" stroke-dasharray="600" stroke-dashoffset="340" stroke-linecap="round"/>
          <circle cx="50" cy="95" r="8" fill="#10b981"/>
          <text x="50" y="122" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">${SwiftApp.escapeHtml(b.from)}</text>
          <circle cx="550" cy="55" r="8" fill="#3b82f6"/>
          <text x="550" y="82" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">${SwiftApp.escapeHtml(b.to)}</text>
          <g id="bus-gps-marker" transform="translate(275, 68)">
            <circle r="13" fill="#d84e55" stroke="#fff" stroke-width="3"/>
            <text y="4" text-anchor="middle" font-size="12" fill="#fff">🚌</text>
          </g>
        </svg>
        <div style="display:flex;justify-content:space-between;font-size:0.82rem;">
          <span id="live-pct-text">Route Completed: 42%</span>
          <span>Estimated Arrival: <strong>${SwiftApp.escapeHtml(b.droppingPoint.time)}</strong></span>
        </div>
      </div>

      <div class="card" style="padding:18px;background:var(--bg-muted);">
        <div class="tracking-timeline">
          <div class="track-stop passed"><div class="track-dot"></div><strong>${SwiftApp.escapeHtml(b.boardingPoint.name)}</strong><div class="text-muted" style="font-size:0.83rem;">Scheduled ${SwiftApp.escapeHtml(b.boardingPoint.time)} • Departed on time</div></div>
          <div class="track-stop current"><div class="track-dot"></div><strong>Highway Express Plaza (Live Position)</strong><div class="text-muted" style="font-size:0.83rem;">Real-time GPS telemetry active</div></div>
          <div class="track-stop"><div class="track-dot"></div><strong>${SwiftApp.escapeHtml(b.droppingPoint.name)}</strong><div class="text-muted" style="font-size:0.83rem;">Scheduled Arrival: ${SwiftApp.escapeHtml(b.droppingPoint.time)}</div></div>
        </div>
      </div>
    `;

    if (liveTrackTimer) clearInterval(liveTrackTimer);
    liveTrackTimer = setInterval(() => {
      progress = progress >= 85 ? 42 : progress + 4;
      const x = 50 + (500 * progress) / 100;
      const y = 95 - Math.sin((progress / 100) * Math.PI) * 35 - (progress / 100) * 40;
      const marker = document.getElementById('bus-gps-marker');
      const pctEl = document.getElementById('live-pct-text');
      const spdEl = document.getElementById('live-speed-badge');
      if (marker) marker.setAttribute('transform', `translate(${x.toFixed(0)}, ${y.toFixed(0)})`);
      if (pctEl) pctEl.textContent = `Route Completed: ${progress}%`;
      if (spdEl) spdEl.textContent = `● GPS Live • ${70 + (progress % 11)} km/h • On Time`;
    }, 1400);

    modal.classList.remove('hidden');
  }

  function openRescheduleModal(pnr) {
    const b = SwiftStore.get().bookings.find((x) => x.pnr === pnr);
    if (!b) return;
    const today = new Date().toISOString().split('T')[0];
    const fee = b.freeReschedule ? 0 : 100;
    modalTitle.textContent = `Reschedule Journey — ${b.pnr}`;
    modalBody.innerHTML = `
      <form id="reschedule-form">
        <p style="margin-bottom:12px;">Current Journey Date: <strong>${b.journeyDate}</strong> (${SwiftApp.escapeHtml(b.from)} → ${SwiftApp.escapeHtml(b.to)})</p>
        <div class="form-group">
          <label class="form-label">Select New Journey Date</label>
          <input type="date" class="form-control" id="new-resch-date" min="${today}" value="${b.journeyDate}" required />
        </div>
        <div class="card" style="padding:12px;background:var(--bg-muted);margin-bottom:16px;font-size:0.88rem;">
          Reschedule Fee: <strong>${fee === 0 ? 'FREE (Zero-Cancel Shield Active)' : SwiftApp.formatMoney(fee)}</strong>
        </div>
        <button type="submit" class="btn btn-primary">Confirm New Travel Date</button>
      </form>
    `;
    document.getElementById('reschedule-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const newDate = document.getElementById('new-resch-date').value;
      SwiftStore.update((s) => {
        const bk = s.bookings.find((x) => x.pnr === pnr);
        bk.journeyDate = newDate;
      });
      SwiftStore.log('Booking Rescheduled', `PNR ${pnr} moved to ${newDate}`);
      closeModal();
      SwiftApp.showToast(`Booking ${pnr} rescheduled to ${newDate}!`, 'success');
      renderBookings();
    });
    modal.classList.remove('hidden');
  }

  function openCancelModal(pnr) {
    const b = SwiftStore.get().bookings.find((x) => x.pnr === pnr);
    if (!b) return;
    const confirmedPax = b.passengers.filter((p) => p.status === 'Confirmed');
    const chargeRate = b.freeReschedule ? 0 : 0.15;

    modalTitle.textContent = `Cancel Seats & Calculate Refund — ${b.pnr}`;
    modalBody.innerHTML = `
      <div class="card" style="padding:14px;background:var(--warning-bg);border-color:#fde68a;margin-bottom:16px;font-size:0.88rem;">
        <strong>Cancellation Policy:</strong> ${b.freeReschedule ? '0% charge (Free Reschedule / Zero-Cancel Shield active!).' : '15% cancellation fee applies for upcoming trips (>24h before departure).'}
      </div>
      <div style="margin-bottom:16px;">
        <h4 style="margin-bottom:8px;">Select Passengers / Seats to Cancel:</h4>
        ${confirmedPax.map((p) => `
          <label class="filter-check" style="padding:10px;border:1px solid var(--border);border-radius:8px;">
            <input type="checkbox" class="cancel-seat-chk" value="${SwiftApp.escapeHtml(p.seatId)}" data-fare="${p.fare}" checked />
            <span>Seat <strong>${SwiftApp.escapeHtml(p.seatId)}</strong> — ${SwiftApp.escapeHtml(p.name)} (${SwiftApp.formatMoney(p.fare)})</span>
          </label>
        `).join('')}
      </div>
      <div id="refund-preview" class="card" style="padding:16px;background:var(--bg-muted);margin-bottom:16px;"></div>
      <button type="button" class="btn btn-danger" id="confirm-cancel-btn">Confirm Cancellation & Process Refund</button>
    `;

    function updatePreview() {
      const checked = Array.from(modalBody.querySelectorAll('.cancel-seat-chk:checked'));
      const fareSum = checked.reduce((acc, el) => acc + Number(el.dataset.fare), 0);
      const charge = Math.round(fareSum * chargeRate);
      const refund = fareSum - charge;
      document.getElementById('refund-preview').innerHTML = `
        <div>Selected Seats Fare: <strong>${SwiftApp.formatMoney(fareSum)}</strong></div>
        <div>Cancellation Charges (${Math.round(chargeRate * 100)}%): <strong class="text-danger">−${SwiftApp.formatMoney(charge)}</strong></div>
        <div style="font-size:1.1rem;margin-top:6px;">Estimated Refund: <strong class="text-success">${SwiftApp.formatMoney(refund)}</strong></div>
      `;
      return { seatIds: checked.map((c) => c.value), charge, refund };
    }
    updatePreview();
    modalBody.querySelectorAll('.cancel-seat-chk').forEach((chk) => chk.addEventListener('change', updatePreview));

    document.getElementById('confirm-cancel-btn').addEventListener('click', () => {
      const { seatIds, charge, refund } = updatePreview();
      if (!seatIds.length) return SwiftApp.showToast('Select at least one seat to cancel', 'error');

      SwiftStore.update((s) => {
        const booking = s.bookings.find((x) => x.pnr === pnr);
        booking.passengers.forEach((p) => { if (seatIds.includes(p.seatId)) p.status = 'Cancelled'; });
        const bus = s.buses.find((x) => x.id === booking.busId);
        if (bus) {
          bus.seats.forEach((seat) => { if (seatIds.includes(seat.id)) { seat.booked = false; seat.bookedByGender = null; } });
        }
        const remaining = booking.passengers.some((p) => p.status === 'Confirmed');
        booking.status = remaining ? 'Partially Cancelled' : 'Cancelled';
        booking.refunds.push({
          seats: seatIds,
          chargeAmount: charge,
          refundAmount: refund,
          status: 'Processed',
          refundTxnId: 'RFND' + Math.floor(100000 + Math.random() * 900000),
          date: new Date().toISOString()
        });
      });

      SwiftStore.log('Ticket Cancelled', `PNR ${pnr} seats [${seatIds.join(', ')}] refunded ${SwiftApp.formatMoney(refund)}`);
      closeModal();
      SwiftApp.showToast(`Cancelled seats [${seatIds.join(', ')}]. Refund of ${SwiftApp.formatMoney(refund)} initiated!`, 'success');
      renderBookings();
    });

    modal.classList.remove('hidden');
  }

  document.getElementById('booking-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    document.querySelectorAll('#booking-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeTab = btn.dataset.tab;
    renderBookings();
  });

  document.getElementById('pnr-lookup-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const pnr = document.getElementById('pnr-lookup-input').value.trim().toUpperCase();
    if (!pnr) return;
    openTicketModal(pnr);
  });

  renderBookings();

  const urlPnr = new URLSearchParams(window.location.search).get('pnr');
  if (urlPnr) openTicketModal(urlPnr);
});
