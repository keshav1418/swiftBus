/* ==========================================================================
   SwiftBus - Search, Filters, Round-Trip, Seat Hold Timer, Add-ons & Wallet Checkout
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  SwiftApp.initPage('search');

  const params = new URLSearchParams(window.location.search);
  const today = new Date().toISOString().split('T')[0];

  let searchState = {
    from: params.get('from') || 'Bangalore',
    to: params.get('to') || 'Hyderabad',
    date: params.get('date') || today,
    retDate: params.get('retDate') || '',
    sort: 'recommended'
  };

  // Round-trip state: leg 1 = onward, leg 2 = return
  let roundTripLeg = 1;
  let onwardSelection = null; // { bus, route, seats, bp, dp, date, from, to }

  let expandedBusId = null;
  let activeDeck = 'lower';
  let selectedSeatIds = [];
  let selectedBoardingIdx = 0;
  let selectedDroppingIdx = 0;
  let holdSecondsLeft = 600;
  let holdInterval = null;

  const fromSel = document.getElementById('search-from');
  const toSel = document.getElementById('search-to');
  const dateInp = document.getElementById('search-date');
  const retDateInp = document.getElementById('search-ret-date');

  function startHoldTimer() {
    if (holdInterval) clearInterval(holdInterval);
    holdSecondsLeft = 600;
    holdInterval = setInterval(() => {
      holdSecondsLeft = Math.max(0, holdSecondsLeft - 1);
      const el = document.getElementById('seat-hold-clock');
      if (el) {
        const m = String(Math.floor(holdSecondsLeft / 60)).padStart(2, '0');
        const s = String(holdSecondsLeft % 60).padStart(2, '0');
        el.textContent = `${m}:${s}`;
      }
      if (holdSecondsLeft === 0) {
        clearInterval(holdInterval);
        selectedSeatIds = [];
        SwiftApp.showToast('10-minute seat hold expired. Please re-select seats.', 'error');
        renderResults();
      }
    }, 1000);
  }

  function initSearchBar() {
    const db = SwiftStore.get();
    const opts = db.cities.map((c) => `<option value="${SwiftApp.escapeHtml(c.name)}">${SwiftApp.escapeHtml(c.name)}</option>`).join('');
    fromSel.innerHTML = opts;
    toSel.innerHTML = opts;
    fromSel.value = db.cities.some((c) => c.name === searchState.from) ? searchState.from : 'Bangalore';
    toSel.value = db.cities.some((c) => c.name === searchState.to) ? searchState.to : 'Hyderabad';
    searchState.from = fromSel.value;
    searchState.to = toSel.value;
    dateInp.value = searchState.date;
    dateInp.min = today;
    retDateInp.value = searchState.retDate;
    retDateInp.min = today;
  }

  document.getElementById('search-swap-btn').addEventListener('click', () => {
    const tmp = fromSel.value;
    fromSel.value = toSel.value;
    toSel.value = tmp;
  });

  document.getElementById('modify-search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (fromSel.value === toSel.value) return SwiftApp.showToast('Origin and destination must differ', 'error');
    searchState.from = fromSel.value;
    searchState.to = toSel.value;
    searchState.date = dateInp.value || today;
    searchState.retDate = retDateInp.value || '';
    roundTripLeg = 1;
    onwardSelection = null;
    expandedBusId = null;
    selectedSeatIds = [];
    populateDynamicFilters();
    renderResults();
  });

  document.getElementById('save-route-btn').addEventListener('click', () => {
    const user = SwiftStore.getCurrentUser();
    if (!user) return SwiftApp.showToast('Please login in My Account to save routes', 'error');
    SwiftStore.update((s) => {
      const u = s.users.find((x) => x.id === user.id);
      if (!u.savedRoutes.some((r) => r.from === searchState.from && r.to === searchState.to)) {
        u.savedRoutes.push({ from: searchState.from, to: searchState.to });
      }
    });
    SwiftApp.showToast(`Route ${searchState.from} → ${searchState.to} saved to My Account!`, 'success');
  });

  document.getElementById('price-alert-btn').addEventListener('click', () => {
    SwiftStore.update((s) => {
      if (!s.priceAlerts) s.priceAlerts = [];
      s.priceAlerts.push({ from: searchState.from, to: searchState.to, date: searchState.date, createdAt: new Date().toISOString() });
    });
    SwiftApp.showToast(`Price & seat drop alert enabled for ${searchState.from} → ${searchState.to}!`, 'success');
  });

  function activeLegParams() {
    if (searchState.retDate && roundTripLeg === 2) {
      return { from: searchState.to, to: searchState.from, date: searchState.retDate };
    }
    return { from: searchState.from, to: searchState.to, date: searchState.date };
  }

  function ensureRouteAndBuses() {
    const leg = activeLegParams();
    const db = SwiftStore.get();
    let route = db.routes.find(
      (r) => r.from.toLowerCase() === leg.from.toLowerCase() && r.to.toLowerCase() === leg.to.toLowerCase()
    );
    if (!route) {
      route = SwiftStore.update((s) => {
        const newRoute = {
          id: `rt_${leg.from}_${leg.to}`.replace(/\s+/g, ''),
          from: leg.from,
          to: leg.to,
          distanceKm: 380,
          popular: false,
          basePrice: 750,
          boardingPoints: SwiftStore.getCityPoints(leg.from, 20, 30, 20),
          droppingPoints: SwiftStore.getCityPoints(leg.to, 5, 15, 20)
        };
        s.routes.push(newRoute);
        s.buses.push(
          {
            id: `bus_${newRoute.id}_1`,
            routeId: newRoute.id,
            operatorId: 'op2',
            name: 'IntrCity SmartBus AC Sleeper',
            busNumber: 'SB-01-EX-2045',
            ac: true,
            primo: true,
            layoutType: 'Sleeper',
            departureTime: '21:00',
            arrivalTime: '06:15',
            duration: '09h 15m',
            price: 990,
            rating: 4.7,
            reviewCount: 124,
            liveTracking: true,
            amenities: ['WiFi', 'Charging Point', 'Blanket', 'Water Bottle'],
            seats: SwiftStore.buildSeats('Sleeper', 990, 2)
          },
          {
            id: `bus_${newRoute.id}_2`,
            routeId: newRoute.id,
            operatorId: 'op4',
            name: 'Zingbus Express AC Seater',
            busNumber: 'SB-02-EX-1180',
            ac: true,
            primo: false,
            layoutType: 'Seater',
            departureTime: '08:30',
            arrivalTime: '16:45',
            duration: '08h 15m',
            price: 690,
            rating: 4.5,
            reviewCount: 89,
            liveTracking: true,
            amenities: ['WiFi', 'Charging Point', 'Water Bottle'],
            seats: SwiftStore.buildSeats('Seater', 690, 1)
          }
        );
        return newRoute;
      });
    }
    return { db: SwiftStore.get(), route, leg };
  }

  function populateDynamicFilters() {
    const { db, route } = ensureRouteAndBuses();
    document.getElementById('flt-operators-list').innerHTML = db.operators
      .map((op) => `<label class="filter-check"><input type="checkbox" class="flt-op" value="${op.id}" /> ${SwiftApp.escapeHtml(op.name)}</label>`)
      .join('');
    document.getElementById('flt-boarding').innerHTML =
      `<option value="">All Boarding Points</option>` +
      route.boardingPoints.map((bp) => `<option value="${SwiftApp.escapeHtml(bp.name)}">${SwiftApp.escapeHtml(bp.name)} (${bp.time})</option>`).join('');
    document.getElementById('flt-dropping').innerHTML =
      `<option value="">All Dropping Points</option>` +
      route.droppingPoints.map((dp) => `<option value="${SwiftApp.escapeHtml(dp.name)}">${SwiftApp.escapeHtml(dp.name)} (${dp.time})</option>`).join('');

    document.querySelectorAll('.flt-op').forEach((el) => el.addEventListener('change', renderResults));
  }

  function getTimeBucket(hhmm) {
    const h = parseInt(hhmm.split(':')[0], 10);
    if (h >= 6 && h < 12) return 'morning';
    if (h >= 12 && h < 18) return 'afternoon';
    if (h >= 18 && h < 21) return 'evening';
    return 'night';
  }

  function renderResults() {
    const { db, route, leg } = ensureRouteAndBuses();
    let buses = db.buses.filter((b) => b.routeId === route.id);

    // Round-trip banner
    const rtBanner = document.getElementById('roundtrip-status-banner');
    if (searchState.retDate) {
      rtBanner.classList.remove('hidden');
      if (roundTripLeg === 1) {
        rtBanner.innerHTML = `<div><strong>Round-Trip Mode (Step 1 of 2):</strong> Select your Onward Bus (${searchState.from} → ${searchState.to} on ${searchState.date})</div><span class="badge badge-warning">10% Round-Trip Saver Enabled</span>`;
      } else {
        rtBanner.innerHTML = `<div><strong>Round-Trip Mode (Step 2 of 2):</strong> Onward selected (${onwardSelection.bus.name}, Seats: ${onwardSelection.seats.map((s) => s.id).join(', ')}). Now pick Return Bus (${leg.from} → ${leg.to})!</div><button type="button" class="btn btn-sm" style="background:#fff;color:var(--primary);" id="change-onward-btn">← Change Onward</button>`;
        document.getElementById('change-onward-btn').addEventListener('click', () => {
          roundTripLeg = 1;
          expandedBusId = null;
          selectedSeatIds = [];
          populateDynamicFilters();
          renderResults();
        });
      }
    } else {
      rtBanner.classList.add('hidden');
    }

    const primoOnly = document.getElementById('flt-primo').checked;
    const liveOnly = document.getElementById('flt-live').checked;
    const acFilters = Array.from(document.querySelectorAll('.flt-ac:checked')).map((c) => c.value);
    const layoutFilters = Array.from(document.querySelectorAll('.flt-layout:checked')).map((c) => c.value);
    const maxPrice = Number(document.getElementById('flt-price').value);
    const depFilters = Array.from(document.querySelectorAll('.flt-dep:checked')).map((c) => c.value);
    const arrFilters = Array.from(document.querySelectorAll('.flt-arr:checked')).map((c) => c.value);
    const opFilters = Array.from(document.querySelectorAll('.flt-op:checked')).map((c) => c.value);
    const boardingFilter = document.getElementById('flt-boarding').value;
    const droppingFilter = document.getElementById('flt-dropping').value;

    buses = buses.filter((b) => {
      if (primoOnly && !b.primo) return false;
      if (liveOnly && !b.liveTracking) return false;
      if (acFilters.length === 1) {
        if (acFilters[0] === 'ac' && !b.ac) return false;
        if (acFilters[0] === 'nonac' && b.ac) return false;
      }
      if (layoutFilters.length && !layoutFilters.includes(b.layoutType)) return false;
      if (b.price > maxPrice) return false;
      if (depFilters.length && !depFilters.includes(getTimeBucket(b.departureTime))) return false;
      if (arrFilters.length && !arrFilters.includes(getTimeBucket(b.arrivalTime))) return false;
      if (opFilters.length && !opFilters.includes(b.operatorId)) return false;
      if (boardingFilter && !route.boardingPoints.some((bp) => bp.name === boardingFilter)) return false;
      if (droppingFilter && !route.droppingPoints.some((dp) => dp.name === droppingFilter)) return false;
      return true;
    });

    if (searchState.sort === 'price_asc') buses.sort((a, b) => a.price - b.price);
    if (searchState.sort === 'price_desc') buses.sort((a, b) => b.price - a.price);
    if (searchState.sort === 'dep_asc') buses.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
    if (searchState.sort === 'rating_desc') buses.sort((a, b) => b.rating - a.rating);

    document.getElementById('results-route-title').textContent = `${leg.from} → ${leg.to} (${leg.date})`;
    document.getElementById('results-count-label').textContent = `${buses.length} bus${buses.length === 1 ? '' : 'es'} found`;

    const listEl = document.getElementById('bus-results-list');
    if (!buses.length) {
      listEl.innerHTML = `<div class="card" style="padding:36px;text-align:center;"><h3>No buses match your selected filters</h3><p class="text-muted" style="margin:8px 0 14px;">Try clearing some filters or increasing max price.</p></div>`;
      return;
    }

    listEl.innerHTML = buses
      .map((b) => {
        const op = db.operators.find((o) => o.id === b.operatorId) || { name: 'Swift Operator' };
        const availCount = b.seats.filter((s) => !s.booked).length;
        const isExpanded = expandedBusId === b.id;

        return `
          <div class="card bus-card ${b.primo ? 'primo-card' : ''}">
            <div class="bus-card-grid">
              <div>
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <strong style="font-size:1.05rem;">${SwiftApp.escapeHtml(op.name)}</strong>
                  ${b.primo ? '<span class="badge badge-primo">★ PRIMO</span>' : ''}
                  ${b.liveTracking ? '<span class="badge badge-info">📍 Live Track</span>' : ''}
                </div>
                <div class="text-muted" style="font-size:0.86rem;margin:3px 0 8px;">${SwiftApp.escapeHtml(b.name)} • ${b.ac ? 'AC' : 'Non-AC'} ${SwiftApp.escapeHtml(b.layoutType)}</div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${b.amenities.slice(0, 4).map((am) => `<span class="badge badge-neutral">${SwiftApp.escapeHtml(am)}</span>`).join('')}
                </div>
              </div>

              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span class="bus-time">${SwiftApp.escapeHtml(b.departureTime)}</span>
                  <span class="text-muted" style="font-size:0.82rem;">${SwiftApp.escapeHtml(b.duration)}</span>
                  <span class="bus-time">${SwiftApp.escapeHtml(b.arrivalTime)}</span>
                </div>
                <div class="bus-duration-line">
                  <span>${SwiftApp.escapeHtml(leg.from)}</span>
                  <span class="line"></span>
                  <span>${SwiftApp.escapeHtml(leg.to)}</span>
                </div>
              </div>

              <div style="text-align:center;">
                <button type="button" class="rating-badge show-reviews-btn" data-busid="${b.id}" title="View Reviews">★ ${b.rating} (${b.reviewCount})</button>
                <div class="text-muted" style="font-size:0.82rem;margin-top:6px;"><strong>${availCount}</strong> Seats left</div>
              </div>

              <div style="text-align:right;">
                <div class="text-muted" style="font-size:0.78rem;">Starts from</div>
                <div style="font-size:1.35rem;font-weight:800;margin-bottom:8px;">${SwiftApp.formatMoney(b.price)}</div>
                <button type="button" class="btn ${isExpanded ? 'btn-secondary' : 'btn-primary'} toggle-seats-btn" data-busid="${b.id}">
                  ${isExpanded ? 'Hide Seats' : 'Select Seats'}
                </button>
              </div>
            </div>

            <div class="bus-sub-links">
              <button type="button" class="bus-sub-btn show-photos-btn" data-busid="${b.id}">📷 Bus Photos & Amenities</button>
              <button type="button" class="bus-sub-btn show-policy-btn" data-busid="${b.id}">📋 Cancellation Policy</button>
              <button type="button" class="bus-sub-btn show-reviews-btn" data-busid="${b.id}">💬 Reviews (${b.reviewCount})</button>
            </div>

            ${isExpanded ? renderSeatPanelHtml(b, route) : ''}
          </div>
        `;
      })
      .join('');

    listEl.querySelectorAll('.toggle-seats-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (expandedBusId === btn.dataset.busid) {
          expandedBusId = null;
          selectedSeatIds = [];
          if (holdInterval) clearInterval(holdInterval);
        } else {
          expandedBusId = btn.dataset.busid;
          selectedSeatIds = [];
          activeDeck = 'lower';
          selectedBoardingIdx = 0;
          selectedDroppingIdx = 0;
          startHoldTimer();
        }
        renderResults();
      });
    });

    listEl.querySelectorAll('.show-reviews-btn').forEach((btn) => btn.addEventListener('click', () => openReviewsModal(btn.dataset.busid)));
    listEl.querySelectorAll('.show-photos-btn').forEach((btn) => btn.addEventListener('click', () => openPhotosModal(btn.dataset.busid)));
    listEl.querySelectorAll('.show-policy-btn').forEach((btn) => btn.addEventListener('click', () => openPolicyModal(btn.dataset.busid)));

    if (expandedBusId) bindSeatPanelEvents(buses.find((x) => x.id === expandedBusId), route, leg);
  }

  function renderSeatButton(seat) {
    const isSel = selectedSeatIds.includes(seat.id);
    const cls = [
      'seat-btn',
      seat.type,
      seat.booked ? 'booked' : '',
      !seat.booked && seat.genderLock === 'female' ? 'ladies' : '',
      !seat.booked && seat.genderLock === 'male' ? 'gents' : '',
      isSel ? 'selected' : ''
    ].join(' ');
    return `<button type="button" class="${cls}" data-seatid="${seat.id}" ${seat.booked ? 'disabled' : ''} title="Seat ${seat.id} • ${SwiftApp.formatMoney(seat.price)}">
      <span>${seat.id}</span>
      <span style="font-size:0.6rem;opacity:0.82;">${SwiftApp.formatMoney(seat.price)}</span>
    </button>`;
  }

  function renderVerticalDeck(bus, deckName) {
    const deckSeats = bus.seats.filter((s) => s.deck === deckName);
    const isSleeper = bus.layoutType === 'Sleeper';
    const gridClass = isSleeper ? 'seat-grid-sleeper' : 'seat-grid-seater';

    const steeringSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/><path d="M12 14.2V21M3.6 9.5L9.8 11.5M20.4 9.5L14.2 11.5"/></svg>`;

    const cabinHtml = deckName === 'lower'
      ? `<div class="driver-cabin">
           <span class="driver-entry-tag">🚪 Entry</span>
           <div class="driver-seat-box" title="Driver Seat (Reserved)">
             ${steeringSvg}
             <span>Driver Seat</span>
           </div>
         </div>`
      : `<div class="driver-cabin">
           <span class="driver-entry-tag">🪜 Stairs</span>
           <span class="badge badge-neutral" style="font-size:0.68rem;">Upper Cabin</span>
         </div>`;

    let rowsHtml = '';
    if (isSleeper) {
      for (let i = 0; i < deckSeats.length; i += 3) {
        const s1 = deckSeats[i];
        const s2 = deckSeats[i + 1];
        const s3 = deckSeats[i + 2];
        rowsHtml += `
          ${s1 ? renderSeatButton(s1) : '<div></div>'}
          <div class="aisle-cell">|</div>
          ${s2 ? renderSeatButton(s2) : '<div></div>'}
          ${s3 ? renderSeatButton(s3) : '<div></div>'}
        `;
      }
    } else {
      for (let i = 0; i < deckSeats.length; i += 4) {
        const s1 = deckSeats[i];
        const s2 = deckSeats[i + 1];
        const s3 = deckSeats[i + 2];
        const s4 = deckSeats[i + 3];
        rowsHtml += `
          ${s1 ? renderSeatButton(s1) : '<div></div>'}
          ${s2 ? renderSeatButton(s2) : '<div></div>'}
          <div class="aisle-cell">|</div>
          ${s3 ? renderSeatButton(s3) : '<div></div>'}
          ${s4 ? renderSeatButton(s4) : '<div></div>'}
        `;
      }
    }

    return `
      <div class="bus-chassis">
        <div class="bus-deck-title">${deckName === 'lower' ? 'Lower Deck' : 'Upper Deck'} (${SwiftApp.escapeHtml(bus.layoutType)})</div>
        ${cabinHtml}
        <div class="${gridClass}">${rowsHtml}</div>
      </div>
    `;
  }

  function renderSeatPanelHtml(bus, route) {
    const hasUpper = bus.seats.some((s) => s.deck === 'upper');
    const selectedSeats = bus.seats.filter((s) => selectedSeatIds.includes(s.id));
    const subtotal = selectedSeats.reduce((sum, s) => sum + s.price, 0);
    const m = String(Math.floor(holdSecondsLeft / 60)).padStart(2, '0');
    const sec = String(holdSecondsLeft % 60).padStart(2, '0');

    const ctaText =
      searchState.retDate && roundTripLeg === 1
        ? 'Confirm Onward & Pick Return Bus →'
        : 'Proceed to Passenger Details →';

    return `
      <div class="seat-panel">
        <div class="hold-timer-bar">⏳ Seats held for: <span id="seat-hold-clock">${m}:${sec}</span></div>
        <div class="seat-legend">
          <div class="legend-item"><span class="legend-box"></span> Available</div>
          <div class="legend-item"><span class="legend-box booked"></span> Booked</div>
          <div class="legend-item"><span class="legend-box selected"></span> Selected</div>
          <div class="legend-item"><span class="legend-box ladies"></span> Ladies</div>
          <div class="legend-item"><span class="legend-box gents"></span> Gents</div>
        </div>

        <div class="seat-workspace">
          <div class="decks-row">
            ${renderVerticalDeck(bus, 'lower')}
            ${hasUpper ? renderVerticalDeck(bus, 'upper') : ''}
          </div>

          <div class="card" style="padding:18px;background:var(--bg-muted);">
            <h4 style="margin-bottom:12px;">Boarding & Dropping Points</h4>
            <div class="form-group">
              <label class="form-label">Select Boarding Point</label>
              <select class="form-control" id="sel-boarding">
                ${route.boardingPoints.map((bp, i) => `<option value="${i}" ${i === selectedBoardingIdx ? 'selected' : ''}>${SwiftApp.escapeHtml(bp.name)} — ${bp.time}</option>`).join('')}
              </select>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;font-size:0.78rem;">
                <span class="text-muted">${SwiftApp.escapeHtml(route.boardingPoints[selectedBoardingIdx].address)}</span>
                <button type="button" class="btn btn-ghost btn-sm map-preview-btn" data-type="boarding">📍 Map</button>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Select Dropping Point</label>
              <select class="form-control" id="sel-dropping">
                ${route.droppingPoints.map((dp, i) => `<option value="${i}" ${i === selectedDroppingIdx ? 'selected' : ''}>${SwiftApp.escapeHtml(dp.name)} — ${dp.time}</option>`).join('')}
              </select>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;font-size:0.78rem;">
                <span class="text-muted">${SwiftApp.escapeHtml(route.droppingPoints[selectedDroppingIdx].address)}</span>
                <button type="button" class="btn btn-ghost btn-sm map-preview-btn" data-type="dropping">📍 Map</button>
              </div>
            </div>

            <div style="border-top:1px solid var(--border);padding-top:12px;margin-top:10px;">
              <div style="display:flex;justify-content:space-between;font-size:0.9rem;">
                <span>Selected Seats (${selectedSeats.length}):</span>
                <strong>${selectedSeats.map((s) => s.id).join(', ') || 'None'}</strong>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:1.1rem;margin:8px 0 14px;">
                <span>Ticket Fare:</span>
                <strong class="text-primary">${SwiftApp.formatMoney(subtotal)}</strong>
              </div>
              <button type="button" class="btn btn-primary" style="width:100%;" id="proceed-checkout-btn" ${selectedSeats.length ? '' : 'disabled'}>
                ${ctaText}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function bindSeatPanelEvents(bus, route, leg) {
    if (!bus) return;
    document.querySelectorAll('.deck-switch-btn').forEach((btn) => {
      btn.addEventListener('click', () => { activeDeck = btn.dataset.deck; renderResults(); });
    });

    document.querySelectorAll('.seat-btn:not(.booked)').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sid = btn.dataset.seatid;
        if (selectedSeatIds.includes(sid)) {
          selectedSeatIds = selectedSeatIds.filter((id) => id !== sid);
        } else {
          if (selectedSeatIds.length >= 6) return SwiftApp.showToast('Maximum 6 seats per booking', 'error');
          selectedSeatIds.push(sid);
        }
        renderResults();
      });
    });

    document.getElementById('sel-boarding').addEventListener('change', (e) => { selectedBoardingIdx = Number(e.target.value); renderResults(); });
    document.getElementById('sel-dropping').addEventListener('change', (e) => { selectedDroppingIdx = Number(e.target.value); renderResults(); });

    document.querySelectorAll('.map-preview-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pt = btn.dataset.type === 'boarding' ? route.boardingPoints[selectedBoardingIdx] : route.droppingPoints[selectedDroppingIdx];
        document.getElementById('info-modal-title').textContent = `${pt.name} — Location`;
        document.getElementById('info-modal-body').innerHTML = `
          <p><strong>Time:</strong> ${SwiftApp.escapeHtml(pt.time)}</p>
          <p style="margin:6px 0 14px;"><strong>Address:</strong> ${SwiftApp.escapeHtml(pt.address)}</p>
          <div class="live-map-svg-box">
            <svg width="100%" height="120" viewBox="0 0 400 120">
              <path d="M 30 90 Q 180 20 370 60" stroke="#94a3b8" stroke-width="4" stroke-dasharray="6 4" fill="none"/>
              <circle cx="200" cy="48" r="10" fill="#d84e55"/>
              <text x="200" y="75" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">${SwiftApp.escapeHtml(pt.name)}</text>
            </svg>
            <div class="text-muted" style="font-size:0.82rem;">GPS: <code>${pt.lat}, ${pt.lng}</code></div>
          </div>
          <a href="https://maps.google.com/?q=${pt.lat},${pt.lng}" target="_blank" rel="noopener" class="btn btn-primary">Open in Google Maps ↗</a>
        `;
        document.getElementById('info-modal').classList.remove('hidden');
      });
    });

    document.getElementById('proceed-checkout-btn').addEventListener('click', () => {
      const seats = bus.seats.filter((s) => selectedSeatIds.includes(s.id));
      const bp = route.boardingPoints[selectedBoardingIdx];
      const dp = route.droppingPoints[selectedDroppingIdx];
      if (searchState.retDate && roundTripLeg === 1) {
        onwardSelection = { bus, route, seats, bp, dp, date: leg.date, from: leg.from, to: leg.to };
        roundTripLeg = 2;
        expandedBusId = null;
        selectedSeatIds = [];
        populateDynamicFilters();
        renderResults();
        SwiftApp.showToast('Onward bus locked! Now select your return bus.', 'info');
      } else {
        openCheckoutModal({ bus, route, seats, bp, dp, date: leg.date, from: leg.from, to: leg.to });
      }
    });
  }

  function openPhotosModal(busId) {
    const bus = SwiftStore.get().buses.find((b) => b.id === busId);
    document.getElementById('info-modal-title').textContent = `${bus.name} — Photos & Amenities`;
    document.getElementById('info-modal-body').innerHTML = `
      <div class="coach-gallery">
        <div class="coach-photo-card" style="background:linear-gradient(135deg,#1e293b,#475569);">🚌 Exterior Volvo/Coach<br><span style="font-weight:400;font-size:0.76rem;">Air Suspension Multi-Axle</span></div>
        <div class="coach-photo-card" style="background:linear-gradient(135deg,#d84e55,#9f1239);">🛏️ ${bus.layoutType} Cabin<br><span style="font-weight:400;font-size:0.76rem;">Clean Linen & Reading Lamp</span></div>
        <div class="coach-photo-card" style="background:linear-gradient(135deg,#0f766e,#115e59);">🔌 Charging & WiFi<br><span style="font-weight:400;font-size:0.76rem;">High-Speed Onboard Connectivity</span></div>
      </div>
      <h4 style="margin-bottom:8px;">Included Amenities</h4>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${bus.amenities.map((a) => `<span class="badge badge-success">✓ ${SwiftApp.escapeHtml(a)}</span>`).join('')}
      </div>
    `;
    document.getElementById('info-modal').classList.remove('hidden');
  }

  function openPolicyModal(busId) {
    const bus = SwiftStore.get().buses.find((b) => b.id === busId);
    document.getElementById('info-modal-title').textContent = `Cancellation Policy — ${bus.name}`;
    document.getElementById('info-modal-body').innerHTML = `
      <table class="data-table">
        <thead><tr><th>Time Before Departure</th><th>Cancellation Charge</th><th>Refund</th></tr></thead>
        <tbody>
          <tr><td>More than 24 hours</td><td>15%</td><td><strong class="text-success">85%</strong></td></tr>
          <tr><td>12 to 24 hours</td><td>30%</td><td><strong>70%</strong></td></tr>
          <tr><td>Less than 12 hours</td><td>50%</td><td><strong class="text-danger">50%</strong></td></tr>
          <tr><td>With Free-Reschedule Shield</td><td>0%</td><td><strong class="text-success">100% / Free Date Change</strong></td></tr>
        </tbody>
      </table>
    `;
    document.getElementById('info-modal').classList.remove('hidden');
  }

  function openReviewsModal(busId) {
    const db = SwiftStore.get();
    const bus = db.buses.find((b) => b.id === busId);
    const reviews = db.reviews.filter((r) => r.busId === busId && r.status === 'approved');
    document.getElementById('info-modal-title').textContent = `Reviews — ${bus.name}`;
    document.getElementById('info-modal-body').innerHTML = reviews.length
      ? reviews.map((r) => `<div style="border-bottom:1px solid var(--border);padding:10px 0;"><div style="display:flex;justify-content:space-between;"><strong>${SwiftApp.escapeHtml(r.userName)}</strong><span class="rating-badge">★ ${r.rating}</span></div><p style="font-size:0.9rem;margin-top:4px;">${SwiftApp.escapeHtml(r.comment)}</p></div>`).join('')
      : `<p class="text-muted">Rated ★ ${bus.rating} across ${bus.reviewCount} verified journeys.</p>`;
    document.getElementById('info-modal').classList.remove('hidden');
  }

  function openCheckoutModal(currentLeg) {
    const db = SwiftStore.get();
    const user = SwiftStore.getCurrentUser();
    const legs = onwardSelection ? [onwardSelection, currentLeg] : [currentLeg];
    const primarySeats = currentLeg.seats;

    const baseFare = legs.reduce((acc, lg) => acc + lg.seats.reduce((s, x) => s + x.price, 0), 0);
    const roundTripDiscount = onwardSelection ? Math.round(baseFare * 0.1) : 0;
    const convFee = Math.round((baseFare * db.settings.convenienceFeePercent) / 100);
    const gst = Math.round((baseFare * db.settings.gstPercent) / 100);

    let appliedCoupon = null;
    let couponDiscount = 0;

    const modal = document.getElementById('checkout-modal');
    const body = document.getElementById('checkout-modal-body');

    function calcAddons() {
      const paxCount = primarySeats.length;
      const ins = document.getElementById('addon-insurance')?.checked ? 19 * paxCount : 0;
      const resch = document.getElementById('addon-reschedule')?.checked ? 49 * paxCount : 0;
      return ins + resch;
    }

    function calcWallet() {
      if (!user || !document.getElementById('use-wallet-chk')?.checked) return 0;
      const preWallet = Math.max(0, baseFare + convFee + gst + calcAddons() - roundTripDiscount - couponDiscount);
      return Math.min(user.walletBalance, preWallet);
    }

    function calcFinal() {
      return Math.max(0, baseFare + convFee + gst + calcAddons() - roundTripDiscount - couponDiscount - calcWallet());
    }

    body.innerHTML = `
      <form id="checkout-form">
        <div class="grid-2" style="align-items:start;">
          <div>
            <h4 style="margin-bottom:10px;">1. Passenger Details</h4>
            ${primarySeats.map((s, idx) => `
              <div class="card" style="padding:14px;margin-bottom:12px;background:var(--bg-muted);">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                  <strong>Passenger ${idx + 1} (Seat ${s.id})</strong>
                  ${s.genderLock !== 'any' ? `<span class="badge badge-primary">${s.genderLock} only</span>` : ''}
                </div>
                ${user && user.savedPassengers.length ? `
                  <select class="form-control saved-pax-fill" style="margin-bottom:8px;font-size:0.82rem;">
                    <option value="">-- Autofill from Saved Passengers --</option>
                    ${user.savedPassengers.map((sp) => `<option value="${SwiftApp.escapeHtml(sp.name)}|${sp.age}|${sp.gender}">${SwiftApp.escapeHtml(sp.name)} (${sp.age}, ${sp.gender})</option>`).join('')}
                  </select>
                ` : ''}
                <div class="form-group" style="margin-bottom:8px;">
                  <input type="text" class="form-control pax-name" placeholder="Passenger Full Name" value="${idx === 0 && user ? SwiftApp.escapeHtml(user.name) : ''}" required />
                </div>
                <div class="grid-2">
                  <input type="number" class="form-control pax-age" placeholder="Age" min="1" max="110" value="${idx === 0 && user ? 30 : ''}" required />
                  <select class="form-control pax-gender">
                    <option value="male" ${s.genderLock === 'male' ? 'selected' : ''}>Male</option>
                    <option value="female" ${s.genderLock === 'female' ? 'selected' : ''}>Female</option>
                  </select>
                </div>
              </div>
            `).join('')}

            <h4 style="margin:14px 0 8px;">2. Contact, GST & Protection Add-ons</h4>
            <div class="grid-2">
              <div class="form-group"><label class="form-label">Mobile</label><input type="tel" class="form-control" id="chk-mobile" value="${user ? SwiftApp.escapeHtml(user.mobile) : ''}" required /></div>
              <div class="form-group"><label class="form-label">Email</label><input type="email" class="form-control" id="chk-email" value="${user ? SwiftApp.escapeHtml(user.email) : ''}" required /></div>
            </div>
            <div class="form-group"><label class="form-label">Emergency Contact</label><input type="tel" class="form-control" id="chk-emergency" placeholder="Emergency phone number" /></div>
            <div class="grid-2">
              <div class="form-group"><label class="form-label">GSTIN (Optional)</label><input type="text" class="form-control" id="chk-gstin" placeholder="22AAAAA0000A1Z5" /></div>
              <div class="form-group"><label class="form-label">Company Name</label><input type="text" class="form-control" id="chk-company" placeholder="Optional" /></div>
            </div>
            <div class="card" style="padding:12px;background:var(--bg-muted);">
              <label class="filter-check"><input type="checkbox" id="addon-insurance" checked /> 🛡️ Trip & Baggage Insurance (${SwiftApp.formatMoney(19)}/seat)</label>
              <label class="filter-check" style="margin-bottom:0;"><input type="checkbox" id="addon-reschedule" /> 🔄 Free Reschedule & 100% Cancel Shield (${SwiftApp.formatMoney(49)}/seat)</label>
            </div>
          </div>

          <div>
            <div class="card" style="padding:18px;background:var(--bg-muted);margin-bottom:16px;">
              <h4 style="margin-bottom:10px;">Booking Summary (${legs.length} Leg${legs.length > 1 ? 's' : ''})</h4>
              ${legs.map((lg, i) => `
                <div style="font-size:0.85rem;margin-bottom:8px;padding-bottom:8px;border-bottom:1px dashed var(--border);">
                  <strong>${legs.length > 1 ? (i === 0 ? 'Onward: ' : 'Return: ') : ''}${SwiftApp.escapeHtml(lg.from)} → ${SwiftApp.escapeHtml(lg.to)}</strong> (${lg.date})<br>
                  ${SwiftApp.escapeHtml(lg.bus.name)} • Seats: ${lg.seats.map((s) => s.id).join(', ')}
                </div>
              `).join('')}

              <div style="display:flex;gap:8px;margin-bottom:10px;">
                <input type="text" class="form-control" id="chk-coupon-input" placeholder="Coupon (e.g. FIRST100)" />
                <button type="button" class="btn btn-outline btn-sm" id="apply-coupon-btn">Apply</button>
              </div>
              ${user && user.walletBalance > 0 ? `
                <label class="filter-check" style="margin-bottom:10px;color:var(--success);font-weight:600;">
                  <input type="checkbox" id="use-wallet-chk" /> Use SwiftBus Wallet (${SwiftApp.formatMoney(user.walletBalance)} available)
                </label>
              ` : ''}
              <div id="fare-breakdown" style="font-size:0.88rem;border-top:1px solid var(--border);padding-top:10px;"></div>
            </div>

            <div class="card" style="padding:18px;">
              <h4 style="margin-bottom:10px;">3. Payment Method</h4>
              <div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap;">
                <label class="chip-btn"><input type="radio" name="paymethod" value="UPI" checked /> UPI</label>
                <label class="chip-btn"><input type="radio" name="paymethod" value="Card" /> Debit / Credit Card</label>
                <label class="chip-btn"><input type="radio" name="paymethod" value="NetBanking" /> Net Banking</label>
              </div>
              <div id="pay-fields-area">
                <div class="form-group"><label class="form-label">UPI ID</label><input type="text" class="form-control" value="traveler@okaxis" /></div>
              </div>
              <label class="filter-check" style="margin:8px 0 14px;color:var(--text-muted);font-size:0.8rem;">
                <input type="checkbox" id="sim-pay-fail" /> Simulate payment failure (for testing)
              </label>
              <button type="submit" class="btn btn-primary btn-lg" style="width:100%;" id="pay-now-btn">Pay & Confirm</button>
            </div>
          </div>
        </div>
      </form>
    `;

    function updateFareBox() {
      const addons = calcAddons();
      const wallet = calcWallet();
      const total = calcFinal();
      document.getElementById('fare-breakdown').innerHTML = `
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>Base Ticket Fare</span><span>${SwiftApp.formatMoney(baseFare)}</span></div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>Convenience Fee (${db.settings.convenienceFeePercent}%)</span><span>${SwiftApp.formatMoney(convFee)}</span></div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>GST (${db.settings.gstPercent}%)</span><span>${SwiftApp.formatMoney(gst)}</span></div>
        ${addons ? `<div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>Protection Add-ons</span><span>${SwiftApp.formatMoney(addons)}</span></div>` : ''}
        ${roundTripDiscount ? `<div style="display:flex;justify-content:space-between;margin-bottom:4px;color:var(--success);"><span>Round-Trip 10% Saver</span><span>−${SwiftApp.formatMoney(roundTripDiscount)}</span></div>` : ''}
        ${couponDiscount ? `<div style="display:flex;justify-content:space-between;margin-bottom:4px;color:var(--success);"><span>Coupon (${appliedCoupon.code})</span><span>−${SwiftApp.formatMoney(couponDiscount)}</span></div>` : ''}
        ${wallet ? `<div style="display:flex;justify-content:space-between;margin-bottom:4px;color:var(--success);"><span>Wallet Used</span><span>−${SwiftApp.formatMoney(wallet)}</span></div>` : ''}
        <div style="display:flex;justify-content:space-between;font-size:1.15rem;font-weight:800;border-top:1px solid var(--border);padding-top:8px;margin-top:6px;">
          <span>Total Payable</span><span class="text-primary">${SwiftApp.formatMoney(total)}</span>
        </div>
      `;
      document.getElementById('pay-now-btn').textContent = `Pay ${SwiftApp.formatMoney(total)} & Book`;
    }
    updateFareBox();

    ['addon-insurance', 'addon-reschedule', 'use-wallet-chk'].forEach((id) => {
      document.getElementById(id)?.addEventListener('change', updateFareBox);
    });

    body.querySelectorAll('.saved-pax-fill').forEach((sel) => {
      sel.addEventListener('change', () => {
        if (!sel.value) return;
        const [name, age, gender] = sel.value.split('|');
        const card = sel.closest('.card');
        card.querySelector('.pax-name').value = name;
        card.querySelector('.pax-age').value = age;
        card.querySelector('.pax-gender').value = gender;
      });
    });

    document.getElementById('apply-coupon-btn').addEventListener('click', () => {
      const code = document.getElementById('chk-coupon-input').value.trim().toUpperCase();
      const coupon = db.coupons.find((c) => c.code === code && c.active);
      if (!coupon) return SwiftApp.showToast('Invalid or expired coupon code', 'error');
      if (baseFare < coupon.minFare) return SwiftApp.showToast(`Minimum fare ${SwiftApp.formatMoney(coupon.minFare)} required`, 'error');
      appliedCoupon = coupon;
      couponDiscount = coupon.discountType === 'flat' ? coupon.discountValue : Math.min(coupon.maxDiscount, Math.round((baseFare * coupon.discountValue) / 100));
      SwiftApp.showToast(`Coupon ${code} applied!`, 'success');
      updateFareBox();
    });

    body.querySelectorAll('input[name="paymethod"]').forEach((r) => {
      r.addEventListener('change', () => {
        const pf = document.getElementById('pay-fields-area');
        if (r.value === 'UPI') pf.innerHTML = `<div class="form-group"><label class="form-label">UPI ID</label><input type="text" class="form-control" value="traveler@okaxis" /></div>`;
        if (r.value === 'Card') pf.innerHTML = `<div class="form-group"><label class="form-label">Card Number</label><input type="text" class="form-control" value="4242 •••• •••• 4242" /></div><div class="grid-2"><input class="form-control" value="12/28" /><input class="form-control" value="123" /></div>`;
        if (r.value === 'NetBanking') pf.innerHTML = `<div class="form-group"><label class="form-label">Select Bank</label><select class="form-control" id="pay-bank"><option value="HDFC Bank">HDFC Bank</option><option value="ICICI Bank">ICICI Bank</option><option value="SBI">SBI</option><option value="Axis Bank">Axis Bank</option></select></div>`;
      });
    });

    document.getElementById('checkout-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (document.getElementById('sim-pay-fail').checked) {
        return SwiftApp.showToast('Payment Failed! Bank declined transaction.', 'error');
      }

      const paxInputs = Array.from(body.querySelectorAll('.pax-name')).map((el) => {
        const card = el.closest('.card');
        return { name: el.value.trim(), age: Number(card.querySelector('.pax-age').value), gender: card.querySelector('.pax-gender').value };
      });

      for (let i = 0; i < primarySeats.length; i++) {
        const seat = primarySeats[i];
        const info = paxInputs[i] || paxInputs[0];
        if (seat.genderLock !== 'any' && seat.genderLock !== info.gender) {
          return SwiftApp.showToast(`Seat ${seat.id} is reserved for ${seat.genderLock} passengers only.`, 'error');
        }
      }

      const method = body.querySelector('input[name="paymethod"]:checked').value;
      const walletUsed = calcWallet();
      const addonsTotal = calcAddons();
      const tripInsurance = document.getElementById('addon-insurance').checked;
      const freeReschedule = document.getElementById('addon-reschedule').checked;
      const contact = {
        mobile: document.getElementById('chk-mobile').value.trim(),
        email: document.getElementById('chk-email').value.trim(),
        emergency: document.getElementById('chk-emergency').value.trim()
      };
      const gstDetails = {
        gstin: document.getElementById('chk-gstin').value.trim(),
        company: document.getElementById('chk-company').value.trim()
      };

      const createdPnrs = [];
      SwiftStore.update((s) => {
        if (user && walletUsed > 0) {
          const u = s.users.find((x) => x.id === user.id);
          u.walletBalance = Math.max(0, u.walletBalance - walletUsed);
        }

        legs.forEach((lg, legIdx) => {
          const pnr = 'SB' + new Date().getFullYear() + Math.floor(1000 + Math.random() * 9000);
          createdPnrs.push(pnr);
          const op = s.operators.find((o) => o.id === lg.bus.operatorId) || { name: 'SwiftBus Partner' };
          const paxList = lg.seats.map((seat, i) => {
            const info = paxInputs[i] || paxInputs[0];
            return { name: info.name, age: info.age, gender: info.gender, seatId: seat.id, fare: seat.price, status: 'Confirmed' };
          });
          const legBase = lg.seats.reduce((a, x) => a + x.price, 0);
          const legPaid = legIdx === 0 ? calcFinal() : Math.round(legBase * 0.9);

          s.bookings.unshift({
            pnr,
            userId: user ? user.id : 'guest',
            busId: lg.bus.id,
            operatorName: op.name,
            busName: lg.bus.name,
            busType: `${lg.bus.ac ? 'AC' : 'Non-AC'} ${lg.bus.layoutType}`,
            from: lg.from,
            to: lg.to,
            journeyDate: lg.date,
            departureTime: lg.bus.departureTime,
            arrivalTime: lg.bus.arrivalTime,
            boardingPoint: lg.bp,
            droppingPoint: lg.dp,
            passengers: paxList,
            contact,
            gstDetails,
            tripInsurance,
            freeReschedule,
            walletUsed: legIdx === 0 ? walletUsed : 0,
            pricing: {
              baseFare: legBase,
              convenienceFee: legIdx === 0 ? convFee : 0,
              gst: legIdx === 0 ? gst : 0,
              addons: legIdx === 0 ? addonsTotal : 0,
              discount: legIdx === 0 ? roundTripDiscount + couponDiscount : 0,
              couponCode: appliedCoupon ? appliedCoupon.code : (onwardSelection ? 'ROUNDTRIP10' : ''),
              totalPaid: legPaid
            },
            paymentMethod: method,
            paymentStatus: 'Success',
            transactionId: 'TXN' + Math.floor(10000000 + Math.random() * 90000000),
            status: 'Upcoming',
            createdAt: new Date().toISOString(),
            refunds: []
          });

          const targetBus = s.buses.find((b) => b.id === lg.bus.id);
          if (targetBus) {
            targetBus.seats.forEach((seat) => {
              const matched = paxList.find((p) => p.seatId === seat.id);
              if (matched) { seat.booked = true; seat.bookedByGender = matched.gender; }
            });
          }
        });
      });

      const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
      for (let i = 0; i < legs.length; i++) {
        const lg = legs[i];
        const numericBusId = Number(lg.bus.id);
        try {
          const response = await fetch('/api/bookings/', {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
              'Content-Type': 'application/json',
              ...(csrfToken ? {'X-CSRFToken': csrfToken} : {})
            },
            body: JSON.stringify({
              pnr: createdPnrs[i],
              bus_id: numericBusId,
              bus_name: lg.bus.name,
              bus_number: lg.bus.busNumber,
              origin: lg.from,
              destination: lg.to,
              layout_type: lg.bus.layoutType,
              departure_time: lg.bus.departureTime,
              arrival_time: lg.bus.arrivalTime,
              operator_name: lg.bus.operatorName || lg.bus.name,
              journey_date: lg.date,
              passenger_name: paxInputs[0].name,
              passenger_phone: contact.mobile,
              passenger_email: contact.email,
              seat_numbers: lg.seats.map((seat) => seat.id),
              total_paid: lg.seats.reduce((sum, seat) => sum + seat.price, 0)
            })
          });
          const result = await response.json();
          if (response.ok && i < createdPnrs.length) createdPnrs[i] = result.booking.pnr;
        } catch (error) {
          console.warn('Database booking could not be created:', error);
        }
      }

      SwiftStore.log('Booking Confirmed', `PNR ${createdPnrs.join(', ')} (${legs[0].from} → ${legs[0].to})`);
      if (holdInterval) clearInterval(holdInterval);
      modal.classList.add('hidden');
      SwiftApp.showToast(`Confirmed! PNR: ${createdPnrs.join(', ')}`, 'success');
      window.location.href = `/bookings/?pnr=${createdPnrs[0]}`;
    });

    modal.classList.remove('hidden');
  }

  // Filter & Modal Listeners
  document.getElementById('close-checkout-modal').addEventListener('click', () => document.getElementById('checkout-modal').classList.add('hidden'));
  document.getElementById('close-info-modal').addEventListener('click', () => document.getElementById('info-modal').classList.add('hidden'));

  document.getElementById('flt-price').addEventListener('input', (e) => {
    document.getElementById('max-price-label').textContent = SwiftApp.formatMoney(Number(e.target.value));
    renderResults();
  });

  document.querySelectorAll('#flt-primo, #flt-live, .flt-ac, .flt-layout, .flt-dep, .flt-arr, #flt-boarding, #flt-dropping').forEach((el) => {
    el.addEventListener('change', renderResults);
  });

  document.getElementById('clear-filters-btn').addEventListener('click', () => {
    document.querySelectorAll('#filters-sidebar input[type="checkbox"]').forEach((c) => (c.checked = false));
    document.getElementById('flt-price').value = 2500;
    document.getElementById('max-price-label').textContent = SwiftApp.formatMoney(2500);
    document.getElementById('flt-boarding').value = '';
    document.getElementById('flt-dropping').value = '';
    renderResults();
  });

  document.querySelectorAll('.sort-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.sort-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      searchState.sort = btn.dataset.sort;
      renderResults();
    });
  });

  initSearchBar();
  populateDynamicFilters();
  renderResults();
});
