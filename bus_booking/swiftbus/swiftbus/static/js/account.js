document.addEventListener('DOMContentLoaded', () => {
  SwiftApp.initPage('account');
  const root = document.getElementById('account-root');

  function getCsrfToken() {
    const match = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    if (match) return decodeURIComponent(match[1]);
    return document.querySelector('meta[name="csrf-token"]')?.content || '';
  }

  async function api(path, options = {}) {
    const headers = {'Content-Type': 'application/json', ...(options.headers || {})};
    const csrfToken = getCsrfToken();
    if (csrfToken) headers['X-CSRFToken'] = csrfToken;
    const response = await fetch(path, {...options, headers, credentials: 'same-origin'});
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Request failed');
    return data;
  }

  async function loadSession() {
    try {
      const session = await api('/api/auth/session/');
      if (session.authenticated) renderDashboard(session.user);
      else renderAuth();
    } catch (error) {
      SwiftApp.showToast(error.message, 'error');
      renderAuth();
    }
  }

  function escape(value) {
    return SwiftApp.escapeHtml(String(value || ''));
  }

  function renderAuth() {
    root.innerHTML = `
      <div style="max-width:480px;margin:16px auto;">
        <div class="card" style="padding:28px;">
          <div class="tabs-bar" style="margin-bottom:20px;">
            <button type="button" class="tab-btn active" data-mode="login">Login</button>
            <button type="button" class="tab-btn" data-mode="register">Register</button>
          </div>
          <div id="account-auth-form"></div>
        </div>
      </div>`;

    let mode = 'login';
    const formArea = document.getElementById('account-auth-form');
    function renderForm() {
      formArea.innerHTML = mode === 'login' ? `
        <form id="login-form">
          <div class="form-group"><label class="form-label">Email</label><input type="email" class="form-control" id="auth-email" required /></div>
          <div class="form-group"><label class="form-label">Password</label><input type="password" class="form-control" id="auth-password" required /></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Login</button>
        </form>` : `
        <form id="register-form">
          <div class="form-group"><label class="form-label">Full Name</label><input class="form-control" id="auth-name" required /></div>
          <div class="form-group"><label class="form-label">Mobile Number</label><input type="tel" class="form-control" id="auth-mobile" /></div>
          <div class="form-group"><label class="form-label">Email</label><input type="email" class="form-control" id="auth-email" required /></div>
          <div class="form-group"><label class="form-label">Password</label><input type="password" class="form-control" id="auth-password" minlength="6" required /></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Create Account</button>
        </form>`;

      const form = formArea.querySelector('form');
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const isLogin = mode === 'login';
        const payload = {
          email: document.getElementById('auth-email').value.trim(),
          password: document.getElementById('auth-password').value
        };
        if (!isLogin) {
          payload.name = document.getElementById('auth-name').value.trim();
          payload.mobile = document.getElementById('auth-mobile').value.trim();
        }

        try {
          const result = await api(isLogin ? '/api/auth/login/' : '/api/auth/register/', {
            method: 'POST',
            body: JSON.stringify(payload)
          });
          SwiftApp.showToast(isLogin ? `Welcome back, ${result.user.name}!` : 'Account created successfully!', 'success');
          SwiftApp.refreshSessionHeader(result.user);
          renderDashboard(result.user);
        } catch (error) {
          SwiftApp.showToast(error.message, 'error');
        }
      });
    }

    root.querySelectorAll('[data-mode]').forEach((button) => {
      button.addEventListener('click', () => {
        mode = button.dataset.mode;
        root.querySelectorAll('[data-mode]').forEach((item) => item.classList.toggle('active', item === button));
        renderForm();
      });
    });
    renderForm();
  }

  async function renderDashboard(user) {
    root.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:24px;">
        <div><h1 class="section-title">Welcome, ${escape(user.name)}</h1><p class="text-muted">${escape(user.email)}</p></div>
        <button type="button" class="btn btn-danger" id="logout-btn">Logout</button>
      </div>
      <div class="grid-4" style="margin-bottom:24px;">
        <div class="card kpi-card"><div><div class="text-muted">Account</div><strong>Verified</strong></div><div class="kpi-icon" style="background:var(--success-bg);color:var(--success);">✓</div></div>
        <div class="card kpi-card"><div><div class="text-muted">My Bookings</div><strong id="booking-count">Loading</strong></div><div class="kpi-icon">🚌</div></div>
      </div>
      <div class="card" style="padding:24px;">
        <h3 style="margin-bottom:14px;">My Bookings</h3>
        <div id="dashboard-bookings"><p class="text-muted">Loading bookings...</p></div>
      </div>
      <div class="card" style="padding:24px;margin-top:20px;">
        <h3 style="margin-bottom:14px;">Charter Requests</h3>
        <div id="dashboard-quotes"><p class="text-muted">Loading charter requests...</p></div>
      </div>
      <div class="card" style="padding:24px;margin-top:20px;">
        <h3 style="margin-bottom:14px;">Support Tickets</h3>
        <div id="dashboard-tickets"><p class="text-muted">Loading support tickets...</p></div>
      </div>`;

    document.getElementById('logout-btn').addEventListener('click', async () => {
      try {
        await api('/api/auth/logout/', {method: 'POST', body: '{}'});
        SwiftApp.refreshSessionHeader(null);
        SwiftApp.showToast('Logged out successfully', 'info');
        renderAuth();
      } catch (error) {
        SwiftApp.showToast(error.message, 'error');
      }
    });

    try {
      const data = await api('/api/bookings/');
      document.getElementById('booking-count').textContent = data.bookings.length;
      document.getElementById('dashboard-bookings').innerHTML = data.bookings.length ? data.bookings.map((booking) => `
        <div style="border-bottom:1px solid var(--border);padding:12px 0;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div><strong>${escape(booking.pnr)}</strong><div class="text-muted">${escape(booking.journey_date)} • Seats: ${booking.seat_numbers.map(escape).join(', ')}</div></div>
          ${booking.status === 'cancelled'
            ? '<span class="badge badge-danger">Cancelled</span>'
            : `<button type="button" class="btn btn-danger btn-sm cancel-booking-btn" data-pnr="${escape(booking.pnr)}">Cancel</button>`}
        </div>`).join('') : '<p class="text-muted">No bookings yet.</p>';

      document.querySelectorAll('.cancel-booking-btn').forEach((button) => {
        button.addEventListener('click', async () => {
          if (!confirm('Cancel this booking and restore its seats?')) return;
          try {
            await api('/api/bookings/cancel/', {method: 'POST', body: JSON.stringify({pnr: button.dataset.pnr})});
            SwiftApp.showToast('Booking cancelled', 'success');
            renderDashboard(user);
          } catch (error) {
            SwiftApp.showToast(error.message, 'error');
          }
        });
      });
    } catch (error) {
      document.getElementById('dashboard-bookings').innerHTML = `<p class="text-danger">${escape(error.message)}</p>`;
    }

    try {
      const quoteData = await api('/api/charter-quotes/');
      document.getElementById('dashboard-quotes').innerHTML = quoteData.quotes.length ? quoteData.quotes.map((quote) => `
        <div style="border-bottom:1px solid var(--border);padding:10px 0;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div><strong>${escape(quote.pickup_city)} → ${escape(quote.destination_city)}</strong><div class="text-muted">${escape(quote.vehicle_type)} • ${quote.days} day(s)</div></div>
          <span class="badge badge-warning">${escape(quote.status)}</span>
        </div>`).join('') : '<p class="text-muted">No charter requests yet.</p>';
    } catch (error) {
      document.getElementById('dashboard-quotes').innerHTML = `<p class="text-danger">${escape(error.message)}</p>`;
    }

    try {
      const ticketData = await api('/api/support-tickets/');
      document.getElementById('dashboard-tickets').innerHTML = ticketData.tickets.length ? ticketData.tickets.map((ticket) => `
        <div style="border-bottom:1px solid var(--border);padding:10px 0;">
          <div style="display:flex;justify-content:space-between;gap:12px;"><strong>${escape(ticket.ticket_number)}</strong><span class="badge badge-warning">${escape(ticket.status)}</span></div>
          <div class="text-muted">${escape(ticket.subject)}</div>
        </div>`).join('') : '<p class="text-muted">No support tickets yet.</p>';
    } catch (error) {
      document.getElementById('dashboard-tickets').innerHTML = `<p class="text-danger">${escape(error.message)}</p>`;
    }
  }

  loadSession();
});
