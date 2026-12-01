/* ==========================================================================
   SwiftBus - Admin Panel (17 Connected Management Modules)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const ADMIN_SESSION_KEY = 'swiftbus_admin_session';
  let activeModule = 'dashboard';
  let seatInspectBusId = null;

  const modal = document.getElementById('admin-modal');
  const modalTitle = document.getElementById('admin-modal-title');
  const modalBody = document.getElementById('admin-modal-body');

  function getAdminSession() {
    try {
      const raw = sessionStorage.getItem(ADMIN_SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function renderAdminHeader(adminUser) {
    const db = SwiftStore.get();
    const isDark = localStorage.getItem('swiftbus_theme') === 'dark';
    const lang = SwiftApp.getLang();
    document.body.classList.toggle('dark-theme', isDark);
    const header = document.getElementById('admin-header');
    header.innerHTML = `
      <div class="container header-inner">
        <div class="brand-logo">
          <div class="brand-icon">🛡️</div>
          <span>${SwiftApp.escapeHtml(db.settings.siteName)} <em>Admin</em></span>
        </div>
        <div class="header-actions">
          <button type="button" class="theme-toggle-btn" id="adm-theme-btn" title="Toggle Theme">${isDark ? '☀️' : '🌙'}</button>
          <select class="header-select" id="adm-lang-select" aria-label="Language">
            ${SwiftApp.buildLangOptions(lang)}
          </select>
          <a href="/" class="btn btn-outline btn-sm">Customer Site ↗</a>
          ${
            adminUser
              ? `<span class="badge badge-primo">${SwiftApp.escapeHtml(adminUser.role)}: ${SwiftApp.escapeHtml(adminUser.name)}</span>
                 <button type="button" class="btn btn-danger btn-sm" id="adm-logout-btn">Admin Logout</button>`
              : `<span class="badge badge-danger">Staff Login Required</span>`
          }
        </div>
      </div>
    `;
    document.getElementById('adm-theme-btn').addEventListener('click', () => {
      const nextDark = !(localStorage.getItem('swiftbus_theme') === 'dark');
      localStorage.setItem('swiftbus_theme', nextDark ? 'dark' : 'light');
      renderAdminHeader(getAdminSession());
    });
    document.getElementById('adm-lang-select').addEventListener('change', (e) => SwiftApp.setLang(e.target.value));
    const logoutBtn = document.getElementById('adm-logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem(ADMIN_SESSION_KEY);
        SwiftApp.showToast('Admin session locked.', 'info');
        checkAdminAccess();
      });
    }
    SwiftApp.startTranslationObserver();
  }

  function checkAdminAccess() {
    const adminUser = getAdminSession();
    renderAdminHeader(adminUser);
    const gate = document.getElementById('admin-auth-gate');
    const shell = document.getElementById('admin-shell');
    if (!adminUser) {
      gate.classList.remove('hidden');
      shell.classList.add('hidden');
      return false;
    }
    gate.classList.add('hidden');
    shell.classList.remove('hidden');
    renderModule();
    return true;
  }

  document.getElementById('admin-login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('adm-login-email').value.trim().toLowerCase();
    const pass = document.getElementById('adm-login-pass').value;
    const db = SwiftStore.get();

    // Explicitly block customer accounts from signing into the Admin Portal
    if (db.users.some((u) => u.email.toLowerCase() === email)) {
      return SwiftApp.showToast('Access Denied: Customer accounts are restricted to booking only.', 'error');
    }

    const staff = (db.adminAccounts || []).find((a) => a.email.toLowerCase() === email && a.password === pass);
    if (!staff) {
      return SwiftApp.showToast('Invalid staff credentials.', 'error');
    }

    sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify({ id: staff.id, name: staff.name, role: staff.role, email: staff.email }));
    SwiftStore.log('Admin Login', `${staff.name} (${staff.role}) signed into Admin Console`);
    SwiftApp.showToast(`Welcome, ${staff.name} (${staff.role})`, 'success');
    e.target.reset();
    checkAdminAccess();
  });

  document.getElementById('close-admin-modal').addEventListener('click', () => modal.classList.add('hidden'));
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });

  document.getElementById('admin-sidebar').addEventListener('click', (e) => {
    const btn = e.target.closest('.admin-nav-btn');
    if (!btn) return;
    document.querySelectorAll('.admin-nav-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeModule = btn.dataset.mod;
    renderModule();
  });

  function openModal(title, html) {
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modal.classList.remove('hidden');
  }

  function renderModule() {
    const db = SwiftStore.get();
    const main = document.getElementById('admin-main');

    if (activeModule === 'dashboard') {
      const totalRevenue = db.bookings.reduce((s, b) => s + (b.pricing?.totalPaid || 0), 0);
      const totalSeatsBooked = db.bookings.reduce((s, b) => s + b.passengers.filter((p) => p.status === 'Confirmed').length, 0);
      const openTickets = db.supportTickets.filter((t) => t.status !== 'Resolved').length;
      const pendingQuotes = (db.busHireQuotes || []).filter((q) => q.status === 'Pending Review').length;

      const routeRev = {};
      db.bookings.forEach((b) => {
        const k = `${b.from.slice(0, 3).toUpperCase()}→${b.to.slice(0, 3).toUpperCase()}`;
        routeRev[k] = (routeRev[k] || 0) + (b.pricing?.totalPaid || 0);
      });
      const chartEntries = Object.entries(routeRev);
      const maxVal = Math.max(1, ...chartEntries.map((x) => x[1]));

      main.innerHTML = `
        <div class="section-header">
          <div>
            <h1 class="section-title">Admin Dashboard</h1>
            <p class="section-subtitle">Real-time overview of bookings, fleet revenue, charter quotes & support ops</p>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="admin-export-csv">⬇ Export CSV Report</button>
        </div>

        <div class="grid-4" style="margin-bottom:24px;">
          <div class="card kpi-card"><div><div class="text-muted" style="font-size:0.82rem;">Total Bookings</div><strong style="font-size:1.6rem;">${db.bookings.length}</strong></div><div class="kpi-icon" style="background:var(--primary-light);color:var(--primary);">🎫</div></div>
          <div class="card kpi-card"><div><div class="text-muted" style="font-size:0.82rem;">Gross Revenue</div><strong style="font-size:1.6rem;">${SwiftApp.formatMoney(totalRevenue)}</strong></div><div class="kpi-icon" style="background:var(--success-bg);color:var(--success);">💰</div></div>
          <div class="card kpi-card"><div><div class="text-muted" style="font-size:0.82rem;">Open Tickets / Quotes</div><strong style="font-size:1.6rem;">${openTickets} / ${pendingQuotes}</strong></div><div class="kpi-icon" style="background:var(--info-bg);color:var(--info);">🎧</div></div>
          <div class="card kpi-card"><div><div class="text-muted" style="font-size:0.82rem;">Buses / Booked Seats</div><strong style="font-size:1.6rem;">${db.buses.length} / ${totalSeatsBooked}</strong></div><div class="kpi-icon" style="background:var(--warning-bg);color:var(--warning);">🚌</div></div>
        </div>

        <div class="grid-2" style="margin-bottom:24px;">
          <div class="card" style="padding:20px;">
            <h3 style="margin-bottom:8px;">Revenue by Route</h3>
            <div class="chart-bars">
              ${chartEntries.map(([label, val]) => `
                <div class="chart-bar-col">
                  <span style="font-size:0.74rem;font-weight:700;">${SwiftApp.formatMoney(val)}</span>
                  <div class="chart-bar-fill" style="height:${Math.max(18, Math.round((val / maxVal) * 145))}px;"></div>
                  <span style="font-size:0.75rem;color:var(--text-muted);">${label}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="card" style="padding:20px;">
            <h3 style="margin-bottom:12px;">Live Activity Feed</h3>
            ${(db.activityLog || []).slice(0, 5).map((a) => `
              <div style="padding:8px 0;border-bottom:1px solid var(--border);font-size:0.85rem;">
                <strong>${SwiftApp.escapeHtml(a.action)}</strong> — ${SwiftApp.escapeHtml(a.detail)}
                <div class="text-muted" style="font-size:0.75rem;">${new Date(a.time).toLocaleString()}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card" style="padding:20px;">
          <h3 style="margin-bottom:12px;">Latest Reservations</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>PNR</th><th>Route</th><th>Bus</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                ${db.bookings.slice(0, 6).map((b) => `
                  <tr>
                    <td><strong>${b.pnr}</strong></td>
                    <td>${SwiftApp.escapeHtml(b.from)} → ${SwiftApp.escapeHtml(b.to)}</td>
                    <td>${SwiftApp.escapeHtml(b.busName)}</td>
                    <td>${b.journeyDate}</td>
                    <td>${SwiftApp.formatMoney(b.pricing.totalPaid)}</td>
                    <td><span class="badge ${b.status === 'Upcoming' ? 'badge-info' : b.status === 'Completed' ? 'badge-success' : 'badge-danger'}">${b.status}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      document.getElementById('admin-export-csv').addEventListener('click', exportBookingsCsv);
    }

    else if (activeModule === 'users') {
      main.innerHTML = `
        <div class="section-header"><h1 class="section-title">User Management</h1></div>
        <div class="card table-wrap" style="padding:18px;">
          <table class="data-table">
            <thead><tr><th>Name</th><th>Email</th><th>Mobile</th><th>Wallet</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${db.users.map((u) => `
                <tr>
                  <td><strong>${SwiftApp.escapeHtml(u.name)}</strong></td>
                  <td>${SwiftApp.escapeHtml(u.email)}</td>
                  <td>${SwiftApp.escapeHtml(u.mobile)}</td>
                  <td>${SwiftApp.formatMoney(u.walletBalance)}</td>
                  <td><span class="badge ${u.blocked ? 'badge-danger' : 'badge-success'}">${u.blocked ? 'Blocked' : 'Active'}</span></td>
                  <td style="display:flex;gap:6px;">
                    <button class="btn btn-outline btn-sm edit-user-btn" data-uid="${u.id}">Edit</button>
                    <button class="btn ${u.blocked ? 'btn-success' : 'btn-danger'} btn-sm toggle-block-btn" data-uid="${u.id}">${u.blocked ? 'Unblock' : 'Block'}</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      main.querySelectorAll('.toggle-block-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          SwiftStore.update((s) => { const u = s.users.find((x) => x.id === btn.dataset.uid); u.blocked = !u.blocked; });
          SwiftApp.showToast('User status updated', 'success');
          renderModule();
        });
      });
      main.querySelectorAll('.edit-user-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const u = db.users.find((x) => x.id === btn.dataset.uid);
          openModal('Edit User', `
            <form id="adm-edit-user">
              <div class="form-group"><label class="form-label">Name</label><input class="form-control" id="eu-name" value="${SwiftApp.escapeHtml(u.name)}" required /></div>
              <div class="form-group"><label class="form-label">Email</label><input class="form-control" id="eu-email" value="${SwiftApp.escapeHtml(u.email)}" required /></div>
              <div class="form-group"><label class="form-label">Wallet Balance (INR)</label><input type="number" class="form-control" id="eu-wallet" value="${u.walletBalance}" required /></div>
              <button class="btn btn-primary">Save User</button>
            </form>
          `);
          document.getElementById('adm-edit-user').addEventListener('submit', (e) => {
            e.preventDefault();
            SwiftStore.update((s) => {
              const target = s.users.find((x) => x.id === u.id);
              target.name = document.getElementById('eu-name').value.trim();
              target.email = document.getElementById('eu-email').value.trim();
              target.walletBalance = Number(document.getElementById('eu-wallet').value);
            });
            modal.classList.add('hidden');
            SwiftApp.showToast('User updated', 'success');
            renderModule();
          });
        });
      });
    }

    else if (activeModule === 'operators') {
      main.innerHTML = `
        <div class="section-header"><h1 class="section-title">Bus Operators</h1><button class="btn btn-primary" id="add-op-btn">+ Add Operator</button></div>
        <div class="card table-wrap" style="padding:18px;">
          <table class="data-table">
            <thead><tr><th>Operator Name</th><th>Fleet Size</th><th>Support Phone</th><th>Rating</th><th>Actions</th></tr></thead>
            <tbody>
              ${db.operators.map((op) => `
                <tr>
                  <td><strong>${SwiftApp.escapeHtml(op.name)}</strong></td>
                  <td>${op.fleetSize} buses</td>
                  <td>${SwiftApp.escapeHtml(op.phone)}</td>
                  <td><span class="rating-badge">★ ${op.rating}</span></td>
                  <td><button class="btn btn-danger btn-sm del-op-btn" data-id="${op.id}">Delete</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      document.getElementById('add-op-btn').addEventListener('click', () => {
        openModal('Add New Operator', `
          <form id="adm-add-op">
            <div class="form-group"><label class="form-label">Operator Name</label><input class="form-control" id="op-name" required /></div>
            <div class="grid-2">
              <div class="form-group"><label class="form-label">Fleet Size</label><input type="number" class="form-control" id="op-fleet" value="50" required /></div>
              <div class="form-group"><label class="form-label">Phone</label><input class="form-control" id="op-phone" required /></div>
            </div>
            <button class="btn btn-primary">Add Operator</button>
          </form>
        `);
        document.getElementById('adm-add-op').addEventListener('submit', (e) => {
          e.preventDefault();
          SwiftStore.update((s) => {
            s.operators.push({ id: 'op' + Date.now(), name: document.getElementById('op-name').value.trim(), fleetSize: Number(document.getElementById('op-fleet').value), phone: document.getElementById('op-phone').value.trim(), rating: 4.5, verified: true });
          });
          modal.classList.add('hidden');
          SwiftApp.showToast('Operator added!', 'success');
          renderModule();
        });
      });
      main.querySelectorAll('.del-op-btn').forEach((b) => b.addEventListener('click', () => {
        SwiftStore.update((s) => { s.operators = s.operators.filter((x) => x.id !== b.dataset.id); });
        renderModule();
      }));
    }

    else if (activeModule === 'buses') {
      main.innerHTML = `
        <div class="section-header"><h1 class="section-title">Fleet & Primo Bus Management</h1><button class="btn btn-primary" id="add-bus-btn">+ Add Bus</button></div>
        <div class="card table-wrap" style="padding:18px;">
          <table class="data-table">
            <thead><tr><th>Bus Name</th><th>Route</th><th>Type</th><th>Fare</th><th>Primo</th><th>Seats</th><th>Actions</th></tr></thead>
            <tbody>
              ${db.buses.map((b) => {
                const rt = db.routes.find((r) => r.id === b.routeId);
                return `
                  <tr>
                    <td><strong>${SwiftApp.escapeHtml(b.name)}</strong><div class="text-muted" style="font-size:0.78rem;">${SwiftApp.escapeHtml(b.busNumber)}</div></td>
                    <td>${rt ? `${SwiftApp.escapeHtml(rt.from)} → ${SwiftApp.escapeHtml(rt.to)}` : b.routeId}</td>
                    <td>${b.ac ? 'AC' : 'Non-AC'} ${b.layoutType}</td>
                    <td>${SwiftApp.formatMoney(b.price)}</td>
                    <td><button class="btn btn-sm ${b.primo ? 'badge-primo' : 'btn-outline'} tog-primo-btn" data-id="${b.id}">${b.primo ? '★ Primo' : 'Standard'}</button></td>
                    <td>${b.seats.filter((s) => !s.booked).length} / ${b.seats.length}</td>
                    <td style="display:flex;gap:6px;">
                      <button class="btn btn-outline btn-sm edit-bus-btn" data-id="${b.id}">Edit</button>
                      <button class="btn btn-danger btn-sm del-bus-btn" data-id="${b.id}">Delete</button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
      main.querySelectorAll('.tog-primo-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          SwiftStore.update((s) => { const b = s.buses.find((x) => x.id === btn.dataset.id); b.primo = !b.primo; });
          renderModule();
        });
      });
      document.getElementById('add-bus-btn').addEventListener('click', () => {
        openModal('Add New Bus', `
          <form id="adm-add-bus">
            <div class="form-group"><label class="form-label">Bus Name</label><input class="form-control" id="nb-name" required /></div>
            <div class="grid-2">
              <div class="form-group"><label class="form-label">Bus Number</label><input class="form-control" id="nb-num" value="KA-01-SB-2026" required /></div>
              <div class="form-group"><label class="form-label">Operator</label><select class="form-control" id="nb-op">${db.operators.map((o) => `<option value="${o.id}">${SwiftApp.escapeHtml(o.name)}</option>`).join('')}</select></div>
            </div>
            <div class="grid-2">
              <div class="form-group"><label class="form-label">Route</label><select class="form-control" id="nb-rt">${db.routes.map((r) => `<option value="${r.id}">${SwiftApp.escapeHtml(r.from)} → ${SwiftApp.escapeHtml(r.to)}</option>`).join('')}</select></div>
              <div class="form-group"><label class="form-label">Layout</label><select class="form-control" id="nb-layout"><option value="Sleeper">Sleeper</option><option value="Seater">Seater</option></select></div>
            </div>
            <div class="grid-3">
              <div class="form-group"><label class="form-label">AC</label><select class="form-control" id="nb-ac"><option value="true">AC</option><option value="false">Non-AC</option></select></div>
              <div class="form-group"><label class="form-label">Departure</label><input type="time" class="form-control" id="nb-dep" value="21:30" required /></div>
              <div class="form-group"><label class="form-label">Base Fare (INR)</label><input type="number" class="form-control" id="nb-price" value="950" required /></div>
            </div>
            <button class="btn btn-primary">Create Bus</button>
          </form>
        `);
        document.getElementById('adm-add-bus').addEventListener('submit', (e) => {
          e.preventDefault();
          const layout = document.getElementById('nb-layout').value;
          const price = Number(document.getElementById('nb-price').value);
          SwiftStore.update((s) => {
            s.buses.push({
              id: 'bus' + Date.now(), routeId: document.getElementById('nb-rt').value, operatorId: document.getElementById('nb-op').value,
              name: document.getElementById('nb-name').value.trim(), busNumber: document.getElementById('nb-num').value.trim(),
              ac: document.getElementById('nb-ac').value === 'true', primo: true, layoutType: layout,
              departureTime: document.getElementById('nb-dep').value, arrivalTime: '06:30', duration: '09h 00m',
              price, rating: 4.6, reviewCount: 1, liveTracking: true, amenities: ['WiFi', 'Charging Point'],
              seats: SwiftStore.buildSeats(layout, price, 0)
            });
          });
          modal.classList.add('hidden');
          SwiftApp.showToast('Bus created!', 'success');
          renderModule();
        });
      });
      main.querySelectorAll('.edit-bus-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const b = db.buses.find((x) => x.id === btn.dataset.id);
          openModal('Update Bus', `
            <form id="adm-edit-bus">
              <div class="form-group"><label class="form-label">Bus Name</label><input class="form-control" id="eb-name" value="${SwiftApp.escapeHtml(b.name)}" required /></div>
              <div class="form-group"><label class="form-label">Ticket Fare (INR)</label><input type="number" class="form-control" id="eb-price" value="${b.price}" required /></div>
              <button class="btn btn-primary">Save Changes</button>
            </form>
          `);
          document.getElementById('adm-edit-bus').addEventListener('submit', (e) => {
            e.preventDefault();
            SwiftStore.update((s) => { const t = s.buses.find((x) => x.id === b.id); t.name = document.getElementById('eb-name').value.trim(); t.price = Number(document.getElementById('eb-price').value); });
            modal.classList.add('hidden');
            SwiftApp.showToast('Bus updated', 'success');
            renderModule();
          });
        });
      });
      main.querySelectorAll('.del-bus-btn').forEach((b) => b.addEventListener('click', () => {
        SwiftStore.update((s) => { s.buses = s.buses.filter((x) => x.id !== b.dataset.id); });
        renderModule();
      }));
    }

    else if (activeModule === 'routes') {
      main.innerHTML = `
        <div class="section-header"><h1 class="section-title">Routes & Stops</h1><button class="btn btn-primary" id="add-route-btn">+ Add Route</button></div>
        <div class="card table-wrap" style="padding:18px;">
          <table class="data-table">
            <thead><tr><th>Origin</th><th>Destination</th><th>Distance</th><th>Boarding Stops</th><th>Dropping Stops</th><th>Base Fare</th></tr></thead>
            <tbody>
              ${db.routes.map((r) => `<tr><td><strong>${SwiftApp.escapeHtml(r.from)}</strong></td><td><strong>${SwiftApp.escapeHtml(r.to)}</strong></td><td>${r.distanceKm} km</td><td>${r.boardingPoints.map((p) => p.name).join(', ')}</td><td>${r.droppingPoints.map((p) => p.name).join(', ')}</td><td>${SwiftApp.formatMoney(r.basePrice)}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
      document.getElementById('add-route-btn').addEventListener('click', () => {
        openModal('Add New Route', `
          <form id="adm-add-rt">
            <div class="grid-2"><div class="form-group"><label class="form-label">From</label><input class="form-control" id="rt-from" required /></div><div class="form-group"><label class="form-label">To</label><input class="form-control" id="rt-to" required /></div></div>
            <div class="grid-2"><div class="form-group"><label class="form-label">Distance (km)</label><input type="number" class="form-control" id="rt-dist" value="350" required /></div><div class="form-group"><label class="form-label">Base Price</label><input type="number" class="form-control" id="rt-price" value="750" required /></div></div>
            <div class="form-group"><label class="form-label">Primary Boarding</label><input class="form-control" id="rt-bp" value="Central Bus Stand" required /></div>
            <div class="form-group"><label class="form-label">Primary Dropping</label><input class="form-control" id="rt-dp" value="City Terminus" required /></div>
            <button class="btn btn-primary">Save Route</button>
          </form>
        `);
        document.getElementById('adm-add-rt').addEventListener('submit', (e) => {
          e.preventDefault();
          const from = document.getElementById('rt-from').value.trim();
          const to = document.getElementById('rt-to').value.trim();
          SwiftStore.update((s) => {
            s.routes.push({
              id: 'rt' + Date.now(), from, to, distanceKm: Number(document.getElementById('rt-dist').value), popular: true, basePrice: Number(document.getElementById('rt-price').value),
              boardingPoints: [{ name: document.getElementById('rt-bp').value.trim(), time: '21:00', address: from, lat: 12.97, lng: 77.59 }],
              droppingPoints: [{ name: document.getElementById('rt-dp').value.trim(), time: '06:00', address: to, lat: 17.38, lng: 78.48 }]
            });
            if (!s.cities.some((c) => c.name.toLowerCase() === from.toLowerCase())) s.cities.push({ name: from, state: 'India', code: from.slice(0, 3).toUpperCase() });
            if (!s.cities.some((c) => c.name.toLowerCase() === to.toLowerCase())) s.cities.push({ name: to, state: 'India', code: to.slice(0, 3).toUpperCase() });
          });
          modal.classList.add('hidden');
          SwiftApp.showToast('Route added!', 'success');
          renderModule();
        });
      });
    }

    else if (activeModule === 'schedules') {
      main.innerHTML = `
        <div class="section-header"><h1 class="section-title">Bus Schedules & Timings</h1></div>
        <div class="card table-wrap" style="padding:18px;">
          <table class="data-table">
            <thead><tr><th>Bus</th><th>Departure</th><th>Arrival</th><th>Duration</th><th>Action</th></tr></thead>
            <tbody>
              ${db.buses.map((b) => `<tr><td><strong>${SwiftApp.escapeHtml(b.name)}</strong></td><td><input type="time" class="form-control sch-dep" data-id="${b.id}" value="${b.departureTime}" style="width:130px;" /></td><td><input type="time" class="form-control sch-arr" data-id="${b.id}" value="${b.arrivalTime}" style="width:130px;" /></td><td>${SwiftApp.escapeHtml(b.duration)}</td><td><button class="btn btn-primary btn-sm save-sch-btn" data-id="${b.id}">Save Timing</button></td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
      main.querySelectorAll('.save-sch-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.id;
          SwiftStore.update((s) => {
            const b = s.buses.find((x) => x.id === id);
            b.departureTime = main.querySelector(`.sch-dep[data-id="${id}"]`).value;
            b.arrivalTime = main.querySelector(`.sch-arr[data-id="${id}"]`).value;
          });
          SwiftApp.showToast('Schedule timing saved!', 'success');
        });
      });
    }

    else if (activeModule === 'seats') {
      if (!seatInspectBusId && db.buses.length) seatInspectBusId = db.buses[0].id;
      const bus = db.buses.find((b) => b.id === seatInspectBusId) || db.buses[0];
      main.innerHTML = `
        <div class="section-header">
          <h1 class="section-title">Seat Layout & Availability Manager</h1>
          <select class="form-control" id="seat-bus-select" style="width:320px;">${db.buses.map((b) => `<option value="${b.id}" ${b.id === bus.id ? 'selected' : ''}>${SwiftApp.escapeHtml(b.name)} (${b.layoutType})</option>`).join('')}</select>
        </div>
        <div class="card" style="padding:22px;">
          <p class="text-muted" style="margin-bottom:14px;">Click any seat to toggle Available / Booked status.</p>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(72px,1fr));gap:10px;">
            ${bus.seats.map((s) => `<button type="button" class="seat-btn ${s.type} ${s.booked ? 'booked' : ''}" data-sid="${s.id}" style="height:48px;"><span>${s.id}</span><span style="font-size:0.65rem;">${s.booked ? 'Booked' : 'Open'}</span></button>`).join('')}
          </div>
        </div>
      `;
      document.getElementById('seat-bus-select').addEventListener('change', (e) => { seatInspectBusId = e.target.value; renderModule(); });
      main.querySelectorAll('.seat-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          SwiftStore.update((s) => { const seat = s.buses.find((b) => b.id === bus.id).seats.find((x) => x.id === btn.dataset.sid); seat.booked = !seat.booked; });
          renderModule();
        });
      });
    }

    else if (activeModule === 'bookings') {
      main.innerHTML = `
        <div class="section-header"><h1 class="section-title">All Reservations</h1></div>
        <div class="card table-wrap" style="padding:18px;">
          <table class="data-table">
            <thead><tr><th>PNR</th><th>Passenger(s)</th><th>Route</th><th>Date</th><th>Total</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${db.bookings.map((b) => `
                <tr>
                  <td><strong>${b.pnr}</strong></td>
                  <td>${b.passengers.map((p) => `${SwiftApp.escapeHtml(p.name)} (${p.seatId})`).join('<br>')}</td>
                  <td>${SwiftApp.escapeHtml(b.from)} → ${SwiftApp.escapeHtml(b.to)}</td>
                  <td>${b.journeyDate}</td>
                  <td>${SwiftApp.formatMoney(b.pricing.totalPaid)}</td>
                  <td><span class="badge ${b.status === 'Upcoming' ? 'badge-info' : b.status === 'Completed' ? 'badge-success' : 'badge-danger'}">${b.status}</span></td>
                  <td>${b.status === 'Upcoming' ? `<button class="btn btn-danger btn-sm adm-cancel-bk" data-pnr="${b.pnr}">Cancel</button>` : '—'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      main.querySelectorAll('.adm-cancel-bk').forEach((btn) => {
        btn.addEventListener('click', () => {
          SwiftStore.update((s) => { const b = s.bookings.find((x) => x.pnr === btn.dataset.pnr); b.status = 'Cancelled'; b.passengers.forEach((p) => (p.status = 'Cancelled')); });
          SwiftStore.log('Admin Cancelled Booking', `PNR ${btn.dataset.pnr}`);
          SwiftApp.showToast('Booking cancelled by admin', 'info');
          renderModule();
        });
      });
    }

    else if (activeModule === 'hire') {
      const quotes = db.busHireQuotes || [];
      main.innerHTML = `
        <div class="section-header"><h1 class="section-title">Bus Hire & Charter Quotes</h1></div>
        <div class="card table-wrap" style="padding:18px;">
          <table class="data-table">
            <thead><tr><th>ID</th><th>Client</th><th>Route & Days</th><th>Coach Type</th><th>Quote</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${quotes.map((q) => `
                <tr>
                  <td><strong>${q.id}</strong></td>
                  <td>${SwiftApp.escapeHtml(q.contactName)}<div class="text-muted" style="font-size:0.78rem;">${SwiftApp.escapeHtml(q.phone)}</div></td>
                  <td>${SwiftApp.escapeHtml(q.from)} → ${SwiftApp.escapeHtml(q.to)} (${q.days}d, ${q.startDate})</td>
                  <td>${SwiftApp.escapeHtml(q.vehicleType)}</td>
                  <td><strong>${SwiftApp.formatMoney(q.estimatedCost)}</strong></td>
                  <td><span class="badge ${q.status === 'Approved' ? 'badge-success' : q.status === 'Rejected' ? 'badge-danger' : 'badge-warning'}">${q.status}</span></td>
                  <td style="display:flex;gap:6px;">
                    <button class="btn btn-success btn-sm hire-act-btn" data-id="${q.id}" data-st="Approved">Approve</button>
                    <button class="btn btn-danger btn-sm hire-act-btn" data-id="${q.id}" data-st="Rejected">Reject</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      main.querySelectorAll('.hire-act-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          SwiftStore.update((s) => { const q = s.busHireQuotes.find((x) => x.id === btn.dataset.id); q.status = btn.dataset.st; });
          SwiftStore.log('Charter Quote Updated', `${btn.dataset.id} -> ${btn.dataset.st}`);
          SwiftApp.showToast(`Quote ${btn.dataset.id} marked ${btn.dataset.st}`, 'success');
          renderModule();
        });
      });
    }

    else if (activeModule === 'tickets') {
      main.innerHTML = `
        <div class="section-header"><h1 class="section-title">Customer Support Tickets</h1></div>
        <div class="card table-wrap" style="padding:18px;">
          <table class="data-table">
            <thead><tr><th>Ticket ID</th><th>Category & PNR</th><th>Subject & Issue</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${db.supportTickets.map((t) => `
                <tr>
                  <td><strong>${t.id}</strong></td>
                  <td>${SwiftApp.escapeHtml(t.category)}<div class="text-muted" style="font-size:0.78rem;">${t.pnr || 'No PNR'}</div></td>
                  <td><strong>${SwiftApp.escapeHtml(t.subject)}</strong><div class="text-muted" style="font-size:0.82rem;">${SwiftApp.escapeHtml(t.description)}</div></td>
                  <td><span class="badge ${t.status === 'Resolved' ? 'badge-success' : 'badge-warning'}">${t.status}</span></td>
                  <td><button class="btn btn-primary btn-sm reply-tkt-btn" data-id="${t.id}">Reply / Resolve</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      main.querySelectorAll('.reply-tkt-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tkt = db.supportTickets.find((x) => x.id === btn.dataset.id);
          openModal(`Resolve Ticket ${tkt.id}`, `
            <form id="adm-reply-tkt">
              <p style="margin-bottom:10px;"><strong>${SwiftApp.escapeHtml(tkt.subject)}</strong><br><span class="text-muted">${SwiftApp.escapeHtml(tkt.description)}</span></p>
              <div class="form-group"><label class="form-label">Support Reply</label><textarea class="form-control" id="rtkt-reply" rows="3" required>${SwiftApp.escapeHtml(tkt.reply || 'Issue checked and resolved by SwiftBus Support Team.')}</textarea></div>
              <button class="btn btn-success">Send Reply & Mark Resolved</button>
            </form>
          `);
          document.getElementById('adm-reply-tkt').addEventListener('submit', (e) => {
            e.preventDefault();
            SwiftStore.update((s) => {
              const target = s.supportTickets.find((x) => x.id === tkt.id);
              target.reply = document.getElementById('rtkt-reply').value.trim();
              target.status = 'Resolved';
            });
            modal.classList.add('hidden');
            SwiftApp.showToast(`Ticket ${tkt.id} resolved!`, 'success');
            renderModule();
          });
        });
      });
    }

    else if (activeModule === 'payments') {
      main.innerHTML = `
        <div class="section-header"><h1 class="section-title">Transactions & Refunds</h1></div>
        <div class="card table-wrap" style="padding:18px;">
          <table class="data-table">
            <thead><tr><th>Txn ID</th><th>PNR</th><th>Method</th><th>Paid</th><th>Status</th><th>Refund Details</th></tr></thead>
            <tbody>
              ${db.bookings.map((b) => `<tr><td><code>${b.transactionId}</code></td><td>${b.pnr}</td><td>${SwiftApp.escapeHtml(b.paymentMethod)}</td><td>${SwiftApp.formatMoney(b.pricing.totalPaid)}</td><td><span class="badge badge-success">${b.paymentStatus}</span></td><td>${b.refunds.length ? b.refunds.map((r) => `${SwiftApp.formatMoney(r.refundAmount)} (${r.status})`).join(', ') : 'None'}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    else if (activeModule === 'coupons') {
      main.innerHTML = `
        <div class="section-header"><h1 class="section-title">Coupons & Promo Offers</h1><button class="btn btn-primary" id="add-cp-btn">+ Create Coupon</button></div>
        <div class="card table-wrap" style="padding:18px;">
          <table class="data-table">
            <thead><tr><th>Code</th><th>Title</th><th>Category</th><th>Discount</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${db.coupons.map((c) => `
                <tr>
                  <td><strong>${SwiftApp.escapeHtml(c.code)}</strong></td><td>${SwiftApp.escapeHtml(c.title)}</td><td>${SwiftApp.escapeHtml(c.category)}</td>
                  <td>${c.discountType === 'flat' ? SwiftApp.formatMoney(c.discountValue) : c.discountValue + '%'}</td>
                  <td><span class="badge ${c.active ? 'badge-success' : 'badge-neutral'}">${c.active ? 'Active' : 'Paused'}</span></td>
                  <td style="display:flex;gap:6px;"><button class="btn btn-outline btn-sm tog-cp-btn" data-id="${c.id}">${c.active ? 'Pause' : 'Activate'}</button><button class="btn btn-danger btn-sm del-cp-btn" data-id="${c.id}">Delete</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      document.getElementById('add-cp-btn').addEventListener('click', () => {
        openModal('Create Promo Coupon', `
          <form id="adm-add-cp">
            <div class="grid-2"><div class="form-group"><label class="form-label">Code</label><input class="form-control" id="cp-code" placeholder="SUMMER25" required /></div><div class="form-group"><label class="form-label">Category</label><select class="form-control" id="cp-cat"><option value="Festival">Festival</option><option value="First Booking">First Booking</option><option value="Cashback">Cashback</option><option value="Referral">Referral</option></select></div></div>
            <div class="form-group"><label class="form-label">Title</label><input class="form-control" id="cp-title" required /></div>
            <div class="grid-2"><div class="form-group"><label class="form-label">Type</label><select class="form-control" id="cp-type"><option value="flat">Flat (INR)</option><option value="percent">Percentage (%)</option></select></div><div class="form-group"><label class="form-label">Value</label><input type="number" class="form-control" id="cp-val" value="150" required /></div></div>
            <button class="btn btn-primary">Create Coupon</button>
          </form>
        `);
        document.getElementById('adm-add-cp').addEventListener('submit', (e) => {
          e.preventDefault();
          SwiftStore.update((s) => {
            s.coupons.unshift({
              id: 'cp' + Date.now(), code: document.getElementById('cp-code').value.trim().toUpperCase(),
              title: document.getElementById('cp-title').value.trim(), category: document.getElementById('cp-cat').value,
              discountType: document.getElementById('cp-type').value, discountValue: Number(document.getElementById('cp-val').value),
              minFare: 300, maxDiscount: 300, expiry: '2026-12-31', active: true, gradient: 'linear-gradient(135deg, #d84e55, #1e293b)', description: 'Special admin promo discount.'
            });
          });
          modal.classList.add('hidden');
          SwiftApp.showToast('Coupon created!', 'success');
          renderModule();
        });
      });
      main.querySelectorAll('.tog-cp-btn').forEach((b) => b.addEventListener('click', () => { SwiftStore.update((s) => { const c = s.coupons.find((x) => x.id === b.dataset.id); c.active = !c.active; }); renderModule(); }));
      main.querySelectorAll('.del-cp-btn').forEach((b) => b.addEventListener('click', () => { SwiftStore.update((s) => { s.coupons = s.coupons.filter((x) => x.id !== b.dataset.id); }); renderModule(); }));
    }

    else if (activeModule === 'reviews') {
      main.innerHTML = `
        <div class="section-header"><h1 class="section-title">Customer Reviews Moderation</h1></div>
        <div class="card table-wrap" style="padding:18px;">
          <table class="data-table">
            <thead><tr><th>User</th><th>Rating</th><th>Comment</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${db.reviews.map((r) => `
                <tr>
                  <td><strong>${SwiftApp.escapeHtml(r.userName)}</strong></td><td><span class="rating-badge">★ ${r.rating}</span></td><td>${SwiftApp.escapeHtml(r.comment)}</td>
                  <td><span class="badge ${r.status === 'approved' ? 'badge-success' : 'badge-warning'}">${r.status}</span></td>
                  <td style="display:flex;gap:6px;"><button class="btn btn-outline btn-sm tog-rv-btn" data-id="${r.id}">${r.status === 'approved' ? 'Hide' : 'Approve'}</button><button class="btn btn-danger btn-sm del-rv-btn" data-id="${r.id}">Delete</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      main.querySelectorAll('.tog-rv-btn').forEach((b) => b.addEventListener('click', () => { SwiftStore.update((s) => { const r = s.reviews.find((x) => x.id === b.dataset.id); r.status = r.status === 'approved' ? 'hidden' : 'approved'; }); renderModule(); }));
      main.querySelectorAll('.del-rv-btn').forEach((b) => b.addEventListener('click', () => { SwiftStore.update((s) => { s.reviews = s.reviews.filter((x) => x.id !== b.dataset.id); }); renderModule(); }));
    }

    else if (activeModule === 'reports') {
      const totalRev = db.bookings.reduce((s, b) => s + b.pricing.totalPaid, 0);
      const totalRefunded = db.bookings.reduce((s, b) => s + b.refunds.reduce((rs, r) => rs + r.refundAmount, 0), 0);
      main.innerHTML = `
        <div class="section-header"><h1 class="section-title">Sales & Booking Reports</h1><button class="btn btn-primary" id="rep-csv-btn">⬇ Download CSV Report</button></div>
        <div class="grid-3" style="margin-bottom:20px;">
          <div class="card" style="padding:20px;"><div class="text-muted">Net Ticket Sales</div><strong style="font-size:1.5rem;">${SwiftApp.formatMoney(totalRev)}</strong></div>
          <div class="card" style="padding:20px;"><div class="text-muted">Total Refunds Issued</div><strong style="font-size:1.5rem;color:var(--danger);">${SwiftApp.formatMoney(totalRefunded)}</strong></div>
          <div class="card" style="padding:20px;"><div class="text-muted">Net Retained Revenue</div><strong style="font-size:1.5rem;color:var(--success);">${SwiftApp.formatMoney(totalRev - totalRefunded)}</strong></div>
        </div>
        <div class="card table-wrap" style="padding:18px;">
          <h3 style="margin-bottom:12px;">Operator Performance</h3>
          <table class="data-table">
            <thead><tr><th>Operator</th><th>Bookings</th><th>Revenue</th><th>Avg Rating</th></tr></thead>
            <tbody>
              ${db.operators.map((op) => {
                const opBks = db.bookings.filter((b) => b.operatorName === op.name);
                const rev = opBks.reduce((s, b) => s + b.pricing.totalPaid, 0);
                return `<tr><td><strong>${SwiftApp.escapeHtml(op.name)}</strong></td><td>${opBks.length}</td><td>${SwiftApp.formatMoney(rev)}</td><td>★ ${op.rating}</td></tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
      document.getElementById('rep-csv-btn').addEventListener('click', exportBookingsCsv);
    }

    else if (activeModule === 'cms') {
      main.innerHTML = `
        <div class="section-header"><h1 class="section-title">CMS — Promotional Banners</h1><button class="btn btn-primary" id="add-banner-btn">+ Add Banner</button></div>
        <div class="grid-2">
          ${db.banners.map((b) => `
            <div class="card" style="padding:20px;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <span class="badge badge-primary">${SwiftApp.escapeHtml(b.badge)}</span>
                <span class="badge ${b.active ? 'badge-success' : 'badge-neutral'}">${b.active ? 'Published' : 'Draft'}</span>
              </div>
              <h4>${SwiftApp.escapeHtml(b.title)}</h4>
              <p class="text-muted" style="font-size:0.86rem;margin:6px 0 12px;">${SwiftApp.escapeHtml(b.subtitle)}</p>
              <div style="display:flex;gap:8px;">
                <button class="btn btn-outline btn-sm tog-bn-btn" data-id="${b.id}">${b.active ? 'Unpublish' : 'Publish'}</button>
                <button class="btn btn-danger btn-sm del-bn-btn" data-id="${b.id}">Delete</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      document.getElementById('add-banner-btn').addEventListener('click', () => {
        openModal('Add Promotional Banner', `
          <form id="adm-add-bn">
            <div class="form-group"><label class="form-label">Badge Text</label><input class="form-control" id="bn-badge" value="NEW OFFER" required /></div>
            <div class="form-group"><label class="form-label">Headline</label><input class="form-control" id="bn-title" required /></div>
            <div class="form-group"><label class="form-label">Subtitle</label><textarea class="form-control" id="bn-sub" required></textarea></div>
            <button class="btn btn-primary">Publish Banner</button>
          </form>
        `);
        document.getElementById('adm-add-bn').addEventListener('submit', (e) => {
          e.preventDefault();
          SwiftStore.update((s) => {
            s.banners.unshift({ id: 'bn' + Date.now(), badge: document.getElementById('bn-badge').value.trim(), title: document.getElementById('bn-title').value.trim(), subtitle: document.getElementById('bn-sub').value.trim(), ctaText: 'Book Now', ctaLink: '/search/', active: true });
          });
          modal.classList.add('hidden');
          SwiftApp.showToast('Banner published to Home page!', 'success');
          renderModule();
        });
      });
      main.querySelectorAll('.tog-bn-btn').forEach((b) => b.addEventListener('click', () => { SwiftStore.update((s) => { const bn = s.banners.find((x) => x.id === b.dataset.id); bn.active = !bn.active; }); renderModule(); }));
      main.querySelectorAll('.del-bn-btn').forEach((b) => b.addEventListener('click', () => { SwiftStore.update((s) => { s.banners = s.banners.filter((x) => x.id !== b.dataset.id); }); renderModule(); }));
    }

    else if (activeModule === 'activity') {
      main.innerHTML = `
        <div class="section-header"><h1 class="section-title">System Activity & Audit Log</h1></div>
        <div class="card table-wrap" style="padding:18px;">
          <table class="data-table">
            <thead><tr><th>Timestamp</th><th>Action</th><th>Details</th></tr></thead>
            <tbody>
              ${(db.activityLog || []).map((a) => `<tr><td class="text-muted">${new Date(a.time).toLocaleString()}</td><td><strong>${SwiftApp.escapeHtml(a.action)}</strong></td><td>${SwiftApp.escapeHtml(a.detail)}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    else if (activeModule === 'settings') {
      main.innerHTML = `
        <div class="section-header"><h1 class="section-title">Website Configuration & Permissions</h1></div>
        <form class="card" id="adm-settings-form" style="padding:24px;max-width:740px;">
          <div class="grid-2">
            <div class="form-group"><label class="form-label">Website Name</label><input class="form-control" id="st-name" value="${SwiftApp.escapeHtml(db.settings.siteName)}" required /></div>
            <div class="form-group"><label class="form-label">Default Currency</label>
              <select class="form-control" id="st-curr">
                <option value="INR" ${db.settings.defaultCurrency === 'INR' ? 'selected' : ''}>INR (₹)</option>
                <option value="USD" ${db.settings.defaultCurrency === 'USD' ? 'selected' : ''}>USD ($)</option>
                <option value="EUR" ${db.settings.defaultCurrency === 'EUR' ? 'selected' : ''}>EUR (€)</option>
              </select>
            </div>
            <div class="form-group"><label class="form-label">Convenience Fee (%)</label><input type="number" class="form-control" id="st-conv" value="${db.settings.convenienceFeePercent}" required /></div>
            <div class="form-group"><label class="form-label">GST (%)</label><input type="number" class="form-control" id="st-gst" value="${db.settings.gstPercent}" required /></div>
            <div class="form-group"><label class="form-label">Support Email</label><input class="form-control" id="st-email" value="${SwiftApp.escapeHtml(db.settings.supportEmail)}" required /></div>
            <div class="form-group"><label class="form-label">Support Phone</label><input class="form-control" id="st-phone" value="${SwiftApp.escapeHtml(db.settings.supportPhone)}" required /></div>
          </div>
          <div style="margin:14px 0 20px;">
            <label class="filter-check"><input type="checkbox" id="st-guest" ${db.settings.permissions.allowGuestCheckout ? 'checked' : ''} /> Allow Guest Checkout</label>
            <label class="filter-check"><input type="checkbox" id="st-partial" ${db.settings.permissions.allowPartialCancellation ? 'checked' : ''} /> Allow Partial Seat Cancellation</label>
            <label class="filter-check"><input type="checkbox" id="st-track" ${db.settings.permissions.enableLiveTracking ? 'checked' : ''} /> Enable Live GPS Bus Tracking</label>
          </div>
          <div style="display:flex;gap:12px;flex-wrap:wrap;">
            <button type="submit" class="btn btn-primary">Save Settings</button>
            <button type="button" class="btn btn-danger" id="reset-demo-btn">Reset Demo Database</button>
          </div>
        </form>
      `;
      document.getElementById('adm-settings-form').addEventListener('submit', (e) => {
        e.preventDefault();
        SwiftStore.update((s) => {
          s.settings.siteName = document.getElementById('st-name').value.trim();
          s.settings.defaultCurrency = document.getElementById('st-curr').value;
          s.settings.convenienceFeePercent = Number(document.getElementById('st-conv').value);
          s.settings.gstPercent = Number(document.getElementById('st-gst').value);
          s.settings.supportEmail = document.getElementById('st-email').value.trim();
          s.settings.supportPhone = document.getElementById('st-phone').value.trim();
          s.settings.permissions = {
            allowGuestCheckout: document.getElementById('st-guest').checked,
            allowPartialCancellation: document.getElementById('st-partial').checked,
            enableLiveTracking: document.getElementById('st-track').checked
          };
        });
        SwiftApp.showToast('Website settings saved!', 'success');
        renderAdminHeader(getAdminSession());
      });
      document.getElementById('reset-demo-btn').addEventListener('click', () => {
        SwiftStore.reset();
        SwiftApp.showToast('Demo database reset to defaults', 'info');
        renderModule();
      });
    }
  }

  function exportBookingsCsv() {
    const db = SwiftStore.get();
    const rows = [['PNR', 'From', 'To', 'Date', 'Operator', 'Amount', 'Status']];
    db.bookings.forEach((b) => rows.push([b.pnr, b.from, b.to, b.journeyDate, b.operatorName, b.pricing.totalPaid, b.status]));
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'swiftbus-bookings-report.csv';
    a.click();
    URL.revokeObjectURL(url);
    SwiftApp.showToast('CSV report downloaded!', 'success');
  }

  checkAdminAccess();
});
