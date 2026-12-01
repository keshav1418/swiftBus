/* ==========================================================================
   SwiftBus - Customer Support, Feedback, Contact Us & Policies
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const hash = window.location.hash.replace('#', '');
  SwiftApp.initPage('support');

  let currentTab = ['help', 'ticket', 'feedback', 'contact', 'privacy', 'terms'].includes(hash) ? hash : 'help';

  function activateTab(tabName) {
    currentTab = tabName;
    document.querySelectorAll('#support-tabs .tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === tabName);
    });
    renderTab();
  }

  function renderTab() {
    const db = SwiftStore.get();
    const user = SwiftStore.getCurrentUser();
    const panel = document.getElementById('support-panel');

    if (currentTab === 'help') {
      panel.innerHTML = `
        <div class="grid-3" style="margin-bottom:28px;">
          <div class="card" style="padding:20px;">
            <h4>🎫 Booking Complaints</h4>
            <p class="text-muted" style="font-size:0.88rem;margin:8px 0 12px;">Seat mismatch, boarding point confusion, or e-ticket delivery issues.</p>
            <button class="btn btn-outline btn-sm quick-ticket-btn" data-cat="Booking Complaint">Report Booking Issue</button>
          </div>
          <div class="card" style="padding:20px;">
            <h4>💳 Payment Complaints</h4>
            <p class="text-muted" style="font-size:0.88rem;margin:8px 0 12px;">Amount deducted but PNR not generated, or UPI/card failures.</p>
            <button class="btn btn-outline btn-sm quick-ticket-btn" data-cat="Payment Complaint">Report Payment Issue</button>
          </div>
          <div class="card" style="padding:20px;">
            <h4>↩️ Cancellation Queries</h4>
            <p class="text-muted" style="font-size:0.88rem;margin:8px 0 12px;">Track refund timelines, cancellation charges, or partial cancellations.</p>
            <button class="btn btn-outline btn-sm quick-ticket-btn" data-cat="Cancellation Query">Ask About Refunds</button>
          </div>
        </div>
        <h3 style="margin-bottom:14px;">Frequently Asked Questions</h3>
        <div>
          ${db.faqs.map((f, i) => `
            <div class="faq-item ${i === 0 ? 'open' : ''}">
              <button type="button" class="faq-trigger"><span>${SwiftApp.escapeHtml(f.q)}</span><span>${i === 0 ? '−' : '+'}</span></button>
              <div class="faq-answer">${SwiftApp.escapeHtml(f.a)}</div>
            </div>
          `).join('')}
        </div>
      `;
      panel.querySelectorAll('.faq-trigger').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = btn.parentElement;
          const open = item.classList.toggle('open');
          btn.lastElementChild.textContent = open ? '−' : '+';
        });
      });
      panel.querySelectorAll('.quick-ticket-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          sessionStorage.setItem('sb_ticket_cat', btn.dataset.cat);
          activateTab('ticket');
        });
      });
    } else if (currentTab === 'ticket') {
      const preCat = sessionStorage.getItem('sb_ticket_cat') || 'Booking Complaint';
      const myTickets = db.supportTickets.filter((t) => !user || t.userId === user.id);
      panel.innerHTML = `
        <div class="grid-2" style="align-items:start;">
          <form class="card" id="support-ticket-form" style="padding:24px;">
            <h3 style="margin-bottom:14px;">Submit a Support Ticket</h3>
            <div class="form-group">
              <label class="form-label">Issue Category</label>
              <select class="form-control" id="tkt-cat">
                <option value="Booking Complaint" ${preCat === 'Booking Complaint' ? 'selected' : ''}>Booking Complaint</option>
                <option value="Payment Complaint" ${preCat === 'Payment Complaint' ? 'selected' : ''}>Payment Complaint</option>
                <option value="Cancellation Query" ${preCat === 'Cancellation Query' ? 'selected' : ''}>Cancellation Query</option>
                <option value="Boarding Issue" ${preCat === 'Boarding Issue' ? 'selected' : ''}>Boarding Issue</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">PNR / Booking ID (Optional)</label>
              <input type="text" class="form-control" id="tkt-pnr" placeholder="e.g. SB20269104" />
            </div>
            <div class="form-group">
              <label class="form-label">Subject</label>
              <input type="text" class="form-control" id="tkt-sub" required placeholder="Brief summary of your issue" />
            </div>
            <div class="form-group">
              <label class="form-label">Description</label>
              <textarea class="form-control" id="tkt-desc" rows="4" required placeholder="Describe your query in detail..."></textarea>
            </div>
            <button type="submit" class="btn btn-primary">Submit Support Ticket</button>
          </form>

          <div class="card" style="padding:24px;">
            <h3 style="margin-bottom:14px;">My Support Tickets</h3>
            ${myTickets.length ? myTickets.map((t) => `
              <div style="border-bottom:1px solid var(--border);padding:12px 0;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong>${SwiftApp.escapeHtml(t.id)} — ${SwiftApp.escapeHtml(t.subject)}</strong>
                  <span class="badge ${t.status === 'Resolved' ? 'badge-success' : 'badge-warning'}">${SwiftApp.escapeHtml(t.status)}</span>
                </div>
                <div class="text-muted" style="font-size:0.82rem;margin:4px 0;">${SwiftApp.escapeHtml(t.category)} ${t.pnr ? '• PNR: ' + SwiftApp.escapeHtml(t.pnr) : ''}</div>
                <p style="font-size:0.88rem;">${SwiftApp.escapeHtml(t.description)}</p>
                ${t.reply ? `<div style="margin-top:6px;padding:8px 10px;background:var(--bg-muted);border-radius:6px;font-size:0.84rem;"><strong>Support Reply:</strong> ${SwiftApp.escapeHtml(t.reply)}</div>` : ''}
              </div>
            `).join('') : '<p class="text-muted">No support tickets raised yet.</p>'}
          </div>
        </div>
      `;
      document.getElementById('support-ticket-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const newTkt = {
          id: 'TKT-' + Math.floor(1000 + Math.random() * 9000),
          userId: user ? user.id : 'guest',
          category: document.getElementById('tkt-cat').value,
          pnr: document.getElementById('tkt-pnr').value.trim(),
          subject: document.getElementById('tkt-sub').value.trim(),
          description: document.getElementById('tkt-desc').value.trim(),
          status: 'Open',
          reply: '',
          createdAt: new Date().toISOString()
        };
        const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
        fetch('/api/support-tickets/', {
          method: 'POST',
          credentials: 'same-origin',
          headers: {'Content-Type': 'application/json', ...(csrfToken ? {'X-CSRFToken': csrfToken} : {})},
          body: JSON.stringify({
            category: newTkt.category,
            pnr: newTkt.pnr,
            subject: newTkt.subject,
            description: newTkt.description
          })
        }).then(async (response) => {
          const result = await response.json();
          if (!response.ok) throw new Error(result.error || 'Could not submit ticket');
          SwiftStore.update((state) => { state.supportTickets.unshift({...newTkt, id: result.ticket.ticket_number}); });
          SwiftApp.showToast(`Support ticket ${result.ticket.ticket_number} submitted!`, 'success');
          renderTab();
        }).catch((error) => SwiftApp.showToast(error.message, 'error'));
      });
    } else if (currentTab === 'feedback') {
      panel.innerHTML = `
        <div class="grid-2" style="align-items:start;">
          <form class="card" id="feedback-form" style="padding:24px;">
            <h3 style="margin-bottom:14px;">Share Journey Feedback & Bus Rating</h3>
            <div class="form-group">
              <label class="form-label">Select Bus</label>
              <select class="form-control" id="fb-bus">
                ${db.buses.map((b) => `<option value="${b.id}">${SwiftApp.escapeHtml(b.name)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Your Name</label>
              <input type="text" class="form-control" id="fb-name" value="${user ? SwiftApp.escapeHtml(user.name) : ''}" required />
            </div>
            <div class="form-group">
              <label class="form-label">Rating (1 to 5 Stars)</label>
              <select class="form-control" id="fb-rating">
                <option value="5">★★★★★ (5 - Excellent)</option>
                <option value="4">★★★★☆ (4 - Good)</option>
                <option value="3">★★★☆☆ (3 - Average)</option>
                <option value="2">★★☆☆☆ (2 - Poor)</option>
                <option value="1">★☆☆☆☆ (1 - Very Poor)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Your Review</label>
              <textarea class="form-control" id="fb-comment" rows="3" required placeholder="How was punctuality, cleanliness, and staff behavior?"></textarea>
            </div>
            <button type="submit" class="btn btn-primary">Submit Review</button>
          </form>

          <div class="card" style="padding:24px;">
            <h3 style="margin-bottom:14px;">Recent Customer Reviews</h3>
            ${db.reviews.filter((r) => r.status === 'approved').map((r) => `
              <div style="border-bottom:1px solid var(--border);padding:10px 0;">
                <div style="display:flex;justify-content:space-between;"><strong>${SwiftApp.escapeHtml(r.userName)}</strong><span class="rating-badge">★ ${r.rating}.0</span></div>
                <p style="font-size:0.88rem;margin-top:4px;color:var(--text-secondary);">${SwiftApp.escapeHtml(r.comment)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      document.getElementById('feedback-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const selectedBusId = document.getElementById('fb-bus').value;
        const selectedBus = db.buses.find((bus) => bus.id === selectedBusId);
        const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
        fetch('/api/reviews/', {
          method: 'POST',
          credentials: 'same-origin',
          headers: {'Content-Type': 'application/json', ...(csrfToken ? {'X-CSRFToken': csrfToken} : {})},
          body: JSON.stringify({
            bus_id: selectedBusId,
            bus_name: selectedBus ? selectedBus.name : '',
            bus_number: selectedBus ? selectedBus.busNumber : '',
            user_name: document.getElementById('fb-name').value.trim(),
            rating: Number(document.getElementById('fb-rating').value),
            comment: document.getElementById('fb-comment').value.trim()
          })
        }).then(async (response) => {
          const result = await response.json();
          if (!response.ok) throw new Error(result.error || 'Could not submit review');
          SwiftApp.showToast('Thank you! Your review was submitted for approval.', 'success');
          renderTab();
        }).catch((error) => SwiftApp.showToast(error.message, 'error'));
      });
    } else if (currentTab === 'contact') {
      panel.innerHTML = `
        <div class="grid-2">
          <div class="card" style="padding:24px;">
            <h3 style="margin-bottom:12px;">Contact SwiftBus</h3>
            <p class="text-muted" style="margin-bottom:16px;">Our travel desk operates 24x7 for urgent boarding, rescheduling, and refund assistance.</p>
            <p><strong>📞 Helpline:</strong> ${SwiftApp.escapeHtml(db.settings.supportPhone)}</p>
            <p style="margin-top:8px;"><strong>✉️ Email:</strong> ${SwiftApp.escapeHtml(db.settings.supportEmail)}</p>
            <p style="margin-top:8px;"><strong>📍 Corporate Office:</strong> 5th Floor, Indiranagar Tech Plaza, 100 Feet Road, Bengaluru 560038</p>
            <p style="margin-top:8px;"><strong>💬 WhatsApp Alerts:</strong> +91 90000 12345</p>
          </div>
          <form class="card" id="contact-msg-form" style="padding:24px;">
            <h3 style="margin-bottom:12px;">Send Us a Message</h3>
            <div class="form-group"><label class="form-label">Name</label><input class="form-control" required /></div>
            <div class="form-group"><label class="form-label">Email</label><input type="email" class="form-control" required /></div>
            <div class="form-group"><label class="form-label">Message</label><textarea class="form-control" rows="3" required></textarea></div>
            <button type="submit" class="btn btn-primary">Send Message</button>
          </form>
        </div>
      `;
      document.getElementById('contact-msg-form').addEventListener('submit', (e) => {
        e.preventDefault();
        e.target.reset();
        SwiftApp.showToast('Message received! Our team will respond within 2 hours.', 'success');
      });
    } else if (currentTab === 'privacy') {
      panel.innerHTML = `<div class="card" style="padding:28px;max-width:860px;"><h2>Privacy Policy</h2><p class="text-muted" style="margin:8px 0 16px;">Effective Date: November 2026</p><p>SwiftBus collects only the passenger details required to issue valid bus tickets (Name, Age, Gender, Contact Phone, Email, and optional GSTIN). Payment information is processed securely via encrypted gateways.</p></div>`;
    } else if (currentTab === 'terms') {
      panel.innerHTML = `<div class="card" style="padding:28px;max-width:860px;"><h2>Terms & Conditions</h2><p class="text-muted" style="margin:8px 0 16px;">Updated: November 2026</p><ul style="list-style:disc;padding-left:20px;line-height:1.8;"><li>Passengers must carry a valid government photo ID alongside their QR E-Ticket during boarding.</li><li>Arrive at the selected boarding point at least 15 minutes before scheduled pickup.</li><li>Cancellation refunds follow the time-slab shown at checkout or cancellation.</li></ul></div>`;
    }
  }

  document.getElementById('support-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (btn) activateTab(btn.dataset.tab);
  });

  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace('#', '');
    if (['help', 'ticket', 'feedback', 'contact', 'privacy', 'terms'].includes(h)) activateTab(h);
  });

  activateTab(currentTab);
});
