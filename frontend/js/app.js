(function () {
  'use strict';

  let currentPage = 'dashboard';
  let isLoggedIn = false;
  let mobileSidebarOpen = false;
  let selectedSpecialty = 'all';
  let cart = [];
  let searchQuery = '';

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const formatCurrency = (amount) => `₹${amount.toLocaleString('en-IN')}`;
  const getDoctorById = (id) => {
    const defaultDoc = {
      id: 'default',
      name: 'DearDoctor Practitioner',
      specialty: 'general',
      qualification: 'MBBS, MD',
      experience: 10,
      fee: 500,
      clinic: 'DearDoctor Clinic',
      city: 'Hyderabad',
      initials: 'DD'
    };
    if (!DOCTORS || DOCTORS.length === 0) return defaultDoc;
    if (!id) return DOCTORS[0] || defaultDoc;
    const lookupId = id.toString();
    return DOCTORS.find((d) => d.id.toString() === lookupId) || DOCTORS[0] || defaultDoc;
  };
  const getSpecialtyById = (id) => SPECIALTIES.find((s) => s.id === id) || { name: 'General Medicine', color: '#0d9488', icon: '🩺' };

  async function syncDatabaseData() {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const headers = { 'Authorization': `Bearer ${token}` };

      const profileRes = await fetch('http://localhost:5000/api/v1/auth/profile', { headers });
      const profileJson = await profileRes.json();
      if (profileJson.success && profileJson.data) {
        Object.assign(ME, profileJson.data);
        ME.id = profileJson.data._id;
        ME.initials = ME.name.split(' ').map(n => n[0]).join('');
      }

      const docRes = await fetch('http://localhost:5000/api/v1/doctors');
      const docJson = await docRes.json();
      if (docJson.success) {
        DOCTORS.length = 0;
        docJson.data.forEach(d => {
          DOCTORS.push({
            id: d._id,
            name: d.name,
            initials: d.name.split(' ').map(n => n[0]).join(''),
            color: getSpecialtyById(d.specialty).color || '#0d9488',
            specialty: d.specialty,
            qualification: d.qualification,
            experience: d.experience,
            fee: d.fee,
            clinic: d.clinic,
            city: d.city,
            rating: d.rating,
            reviews: d.reviews,
            patients: d.patients,
            online: d.online,
            verified: d.verified,
            languages: d.languages,
            bio: d.bio
          });
        });
      }

      const aptRes = await fetch('http://localhost:5000/api/v1/appointments', { headers });
      const aptJson = await aptRes.json();
      if (aptJson.success) {
        APPOINTMENTS.length = 0;
        aptJson.data.forEach(a => {
          APPOINTMENTS.push({
            id: a._id,
            doctorId: a.doctorId,
            date: a.date,
            time: a.time,
            type: a.type,
            status: a.status,
            symptoms: a.symptoms,
            clinic: a.clinic
          });
        });
      }

      const rxRes = await fetch('http://localhost:5000/api/v1/prescriptions', { headers });
      const rxJson = await rxRes.json();
      if (rxJson.success) {
        PRESCRIPTIONS.length = 0;
        rxJson.data.forEach(rx => {
          PRESCRIPTIONS.push({
            id: rx._id,
            aptId: rx.aptId,
            doctorId: rx.doctorId,
            doctorName: rx.doctorName,
            specialty: rx.specialty,
            diagnosis: rx.diagnosis,
            medicines: rx.medicines,
            instructions: rx.instructions,
            followUp: rx.followUp,
            date: rx.date
          });
        });
      }

      const reportRes = await fetch('http://localhost:5000/api/v1/reports', { headers });
      const reportJson = await reportRes.json();
      if (reportJson.success) {
        REPORTS.length = 0;
        reportJson.data.forEach(rp => {
          REPORTS.push({
            id: rp._id,
            type: rp.type,
            name: rp.name,
            lab: rp.lab,
            date: rp.date,
            notes: rp.notes
          });
        });
      }

      const payRes = await fetch('http://localhost:5000/api/v1/payments/history', { headers });
      const payJson = await payRes.json();
      if (payJson.success) {
        PAYMENTS.length = 0;
        payJson.data.forEach(p => {
          PAYMENTS.push({
            id: p._id,
            type: p.type,
            desc: p.desc,
            amount: p.amount,
            method: p.method,
            status: p.status,
            txn: p.txn,
            date: p.date
          });
        });
      }

      const medRes = await fetch('http://localhost:5000/api/v1/pharmacy/medicines');
      const medJson = await medRes.json();
      if (medJson.success && medJson.data && medJson.data.length > 0) {
        MEDICINES.length = 0;
        medJson.data.forEach(m => {
          MEDICINES.push({
            id: m._id,
            name: m.name,
            mfg: m.mfg,
            price: m.price,
            pack: m.pack,
            rx: m.rx,
            stock: m.stock,
            icon: m.icon || '💊',
            image: m.image
          });
        });
      }

      const orderRes = await fetch('http://localhost:5000/api/v1/pharmacy/orders', { headers });
      const orderJson = await orderRes.json();
      if (orderJson.success) {
        ORDERS.length = 0;
        orderJson.data.forEach(o => {
          ORDERS.push({
            id: o._id,
            items: o.items,
            total: o.total,
            status: o.status,
            date: o.date,
            delivery: o.delivery
          });
        });
      }

      const notifRes = await fetch('http://localhost:5000/api/v1/notifications', { headers });
      const notifJson = await notifRes.json();
      if (notifJson.success) {
        NOTIFICATIONS.length = 0;
        notifJson.data.forEach(n => {
          NOTIFICATIONS.push({
            id: n._id,
            type: n.type,
            title: n.title,
            msg: n.msg,
            icon: n.icon || '🔔',
            read: n.read,
            time: n.time
          });
        });
      }

      const spendsRes = await fetch('http://localhost:5000/api/v1/analytics/spends', { headers });
      const spendsJson = await spendsRes.json();
      if (spendsJson.success) {
        MONTHLY_SPEND.length = 0;
        spendsJson.data.forEach(m => {
          MONTHLY_SPEND.push({
            month: m.label,
            amount: m.value
          });
        });
      }

      const catRes = await fetch('http://localhost:5000/api/v1/analytics/categories', { headers });
      const catJson = await catRes.json();
      if (catJson.success) {
        CATEGORY_SPEND.length = 0;
        catJson.data.forEach(c => {
          CATEGORY_SPEND.push({
            cat: c.name,
            amount: c.value,
            pct: c.percent,
            color: c.color
          });
        });
      }
    } catch (err) {
      console.error('Error syncing dynamic database data:', err);
    }
  }

  function showToast(message, icon = '✅') {
    const root = $('#toast-root');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <span class="toast-msg">${message}</span>
    `;
    root.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  function showModal(title, bodyHtml, footerHtml = '') {
    const root = $('#modal-root');
    root.innerHTML = `
      <div class="modal-wrap" id="modal-overlay">
        <div class="modal-box">
          <div class="modal-head">
            <h3 class="modal-title">${title}</h3>
            <button class="modal-x" id="modal-close-btn">✕</button>
          </div>
          <div class="modal-body">${bodyHtml}</div>
          ${footerHtml ? `<div class="modal-foot">${footerHtml}</div>` : ''}
        </div>
      </div>
    `;
    $('#modal-close-btn').onclick = closeModal;
    $('#modal-overlay').onclick = (e) => {
      if (e.target.id === 'modal-overlay') closeModal();
    };
  }

  function closeModal() {
    const root = $('#modal-root');
    const box = root.querySelector('.modal-box');
    if (box) {
      box.style.transform = 'scale(0.95) translateY(10px)';
      box.style.opacity = '0';
      root.querySelector('.modal-wrap').style.opacity = '0';
      setTimeout(() => { root.innerHTML = ''; }, 200);
    }
  }

  async function navigateTo(page, keepSearch = false) {
    currentPage = page;

    if (!keepSearch) {
      searchQuery = '';
      const searchBox = $('#global-search');
      if (searchBox) {
        searchBox.value = '';
      }
    }

    await syncDatabaseData();

    $$('.rail-item').forEach((item) => {
      item.classList.toggle('active', item.dataset.p === page);
    });

    const pageHeaders = {
      dashboard: ['Welcome back, Vaibhav', 'Here is an overview of your health schedule'],
      doctors: ['Find Medical Specialists', 'Search and book verified professionals'],
      appointments: ['Appointments Schedule', 'Manage your upcoming consultations and logs'],
      prescriptions: ['Digital Prescriptions', 'View medications prescribed by your doctors'],
      reports: ['Medical Records', 'Securely store and share lab reports'],
      pharmacy: ['DearDoctor Pharmacy', 'Order prescribed and OTC medications online'],
      telemedicine: ['Virtual Consultations', 'Launch secure high-definition video calls'],
      payments: ['Billing & Transactions', 'Track fees, payment details, and refunds'],
      notifications: ['Your Inbox', 'Stay updated on reminders and alerts'],
      analytics: ['Wellness Analytics', 'Analyze medical spends and tracking data'],
      profile: ['Account Settings', 'Manage your credentials and medical profile'],
      admin: ['System Administration', 'Verify credentials and moderate activities']
    };

    const [title, subtitle] = pageHeaders[page] || ['Dashboard', ''];
    $('#h-title').textContent = title;
    $('#h-crumb').textContent = subtitle;

    if (mobileSidebarOpen) toggleMobileSidebar();

    renderPage(page);
  }

  function renderPage(page) {
    const pageRoot = $('#page-root');
    pageRoot.innerHTML = '';

    const renderers = {
      dashboard: renderDashboard,
      doctors: renderDoctors,
      appointments: renderAppointments,
      prescriptions: renderPrescriptions,
      reports: renderReports,
      pharmacy: renderPharmacy,
      telemedicine: renderTelemedicine,
      payments: renderPayments,
      notifications: renderNotifications,
      analytics: renderAnalytics,
      profile: renderProfile,
      admin: renderAdmin
    };

    const renderFn = renderers[page] || renderDashboard;
    pageRoot.innerHTML = renderFn();
    attachListeners(page);
    if (window.lucide) {
      lucide.createIcons();
    }
  }

  function renderDashboard() {
    const upcoming = APPOINTMENTS.filter(a => a.status === 'confirmed' || a.status === 'booked');
    const recentRx = PRESCRIPTIONS.slice(0, 2);

    return `
      <div class="tiles">
        <div class="card tile">
          <div class="tile-icon teal">📅</div>
          <div class="tile-label">Next Visit</div>
          <div class="tile-value" style="font-size:18px">${upcoming.length > 0 ? `${upcoming[0].date} at ${upcoming[0].time}` : 'No upcoming visits'}</div>
          <div class="tile-change up">Confirmed</div>
        </div>
        <div class="card tile">
          <div class="tile-icon amber">💊</div>
          <div class="tile-label">Active Prescriptions</div>
          <div class="tile-value">${ME.activePrescriptions}</div>
          <div class="tile-change up">Updated today</div>
        </div>
        <div class="card tile">
          <div class="tile-icon rose">❤️</div>
          <div class="tile-label">Average Pulse</div>
          <div class="tile-value">72 <span style="font-size:14px;color:var(--text-secondary)">bpm</span></div>
          <div class="tile-change up">Normal range</div>
        </div>
        <div class="card tile">
          <div class="tile-icon blue">📋</div>
          <div class="tile-label">Uploaded Records</div>
          <div class="tile-value">${REPORTS.length}</div>
          <div class="tile-change up">Cloud secure</div>
        </div>
      </div>

      <div class="bento">
        <div>
          <div class="sec-head"><div class="sec-title">Quick Actions</div></div>
          <div class="qa-row">
            <button class="qa-btn" id="qa-find-doc"><span class="qa-icon">🔍</span> Find Doctor</button>
            <button class="qa-btn" id="qa-upload-report"><span class="qa-icon">📁</span> Upload Record</button>
            <button class="qa-btn" id="qa-order-meds"><span class="qa-icon">🏪</span> Buy Medicines</button>
            <button class="qa-btn" id="qa-start-consult"><span class="qa-icon">📹</span> Instant Consult</button>
          </div>

          <div class="card" style="margin-bottom: 20px;">
            <div class="card-header"><div class="sec-title">Recent Prescriptions</div><button class="btn btn-ghost btn-sm" id="btn-view-all-rx">View All →</button></div>
            <div class="card-body">
              ${recentRx.map(rx => `
                <div class="rx-card" data-rx-id="${rx.id}">
                  <div class="rx-icon" style="background:var(--primary-bg);color:var(--primary)">💊</div>
                  <div class="rx-info">
                    <div class="rx-title">${rx.diagnosis}</div>
                    <div class="rx-sub">By ${rx.doctorName} • ${rx.date}</div>
                    <div class="rx-pills">
                      ${rx.medicines.map(m => `<span class="rx-pill">${m.name}</span>`).join('')}
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:18px">
          <div class="card">
            <div class="card-header"><div class="sec-title">Your Schedule</div></div>
            <div class="card-body">
              <div class="cal-mini" style="margin-bottom:16px">
                <div class="cal-day-head">M</div><div class="cal-day-head">T</div><div class="cal-day-head">W</div>
                <div class="cal-day-head">T</div><div class="cal-day-head">F</div><div class="cal-day-head">S</div>
                <div class="cal-day-head">S</div>
                <div class="cal-day empty"></div><div class="cal-day empty"></div><div class="cal-day empty"></div>
                <div class="cal-day empty"></div><div class="cal-day">16</div><div class="cal-day today">17</div>
                <div class="cal-day">18</div><div class="cal-day">19</div><div class="cal-day has-apt">20</div>
                <div class="cal-day">21</div><div class="cal-day has-apt">22</div><div class="cal-day">23</div>
                <div class="cal-day">24</div>
              </div>
              <div class="apt-list">
                ${upcoming.slice(0, 2).map(apt => {
                  const doc = getDoctorById(apt.doctorId);
                  const spec = getSpecialtyById(doc.specialty);
                  return `
                    <div class="apt-item" data-apt-id="${apt.id}">
                      <div class="apt-time-col">
                        <div class="apt-time">${apt.time}</div>
                        <div class="apt-date">${apt.date.slice(5)}</div>
                      </div>
                      <div class="apt-line" style="background:${spec.color || 'var(--primary)'}"></div>
                      <div class="apt-info">
                        <div class="apt-doc">${doc.name}</div>
                        <div class="apt-type">${spec.name} • ${apt.type}</div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><div class="sec-title">Recent Timeline</div></div>
            <div class="card-body">
              <div class="timeline">
                <div class="tl-item">
                  <div class="tl-dot"></div>
                  <div class="tl-text">Fever checkup booked with <strong>Dr. Sneha Reddy</strong></div>
                  <div class="tl-time">Jul 20, 10:30 AM</div>
                </div>
                <div class="tl-item">
                  <div class="tl-dot"></div>
                  <div class="tl-text">Prescription added by <strong>Dr. Meera Nair</strong></div>
                  <div class="tl-time">Jul 10, 11:00 AM</div>
                </div>
                <div class="tl-item">
                  <div class="tl-dot"></div>
                  <div class="tl-text">CBC blood test reports uploaded</div>
                  <div class="tl-time">Jul 08, 02:15 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderDoctors() {
    let filtered = DOCTORS.filter(d => selectedSpecialty === 'all' || d.specialty === selectedSpecialty);
    
    if (searchQuery) {
      filtered = filtered.filter(d => 
        d.name.toLowerCase().includes(searchQuery) || 
        d.clinic.toLowerCase().includes(searchQuery) || 
        d.city.toLowerCase().includes(searchQuery) ||
        getSpecialtyById(d.specialty).name.toLowerCase().includes(searchQuery)
      );
    }

    return `
      <div class="filter-row">
        <span class="spec-pill ${selectedSpecialty === 'all' ? 'active' : ''}" data-spec="all">✨ All Specialities</span>
        ${SPECIALTIES.map(s => `
          <span class="spec-pill ${selectedSpecialty === s.id ? 'active' : ''}" data-spec="${s.id}">${s.icon} ${s.name}</span>
        `).join('')}
      </div>

      ${filtered.length === 0 ? `
        <div class="empty" style="text-align:center;padding:40px;color:var(--text-secondary)">
          <div class="empty-icon" style="font-size:48px;margin-bottom:12px">🔍</div>
          <div class="empty-title" style="font-size:18px;font-weight:700;color:var(--text-primary)">No doctors found</div>
          <div class="empty-desc" style="font-size:13px;margin-top:4px">We couldn't find any medical practitioners matching "${searchQuery}".</div>
        </div>
      ` : `
        <div class="doc-grid">
          ${filtered.map(d => {
            const spec = getSpecialtyById(d.specialty);
            return `
              <div class="card doc-card" data-doc-id="${d.id}">
                <div class="doc-card-top" style="background:${spec.color}"></div>
                <div class="doc-card-body">
                  <div class="doc-card-row">
                    <div class="doc-av-wrap">
                      <div class="doc-av-ring" style="background:linear-gradient(135deg, ${spec.color}22, ${spec.color})">
                        <div class="av" style="background:var(--bg-sidebar)">${d.initials}</div>
                      </div>
                    </div>
                    <div class="doc-info">
                      <div class="doc-name">${d.name}</div>
                      <div class="doc-spec">${spec.name} • ${d.qualification}</div>
                      <div class="doc-meta">
                        <span class="doc-meta-item">⭐ ${d.rating} (${d.reviews})</span>
                        <span class="doc-meta-item">💼 ${d.experience} Yrs</span>
                      </div>
                    </div>
                  </div>
                  <div class="doc-fee">
                    <div>
                      <div style="font-size:11px;color:var(--text-tertiary)">CONSULTATION FEE</div>
                      <div class="doc-fee-amount">${formatCurrency(d.fee)}</div>
                    </div>
                    <button class="btn btn-fill btn-pill btn-sm btn-book-doc" data-doc-id="${d.id}">Book Visit</button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}
    `;
  }

  function renderAppointments() {
    return `
      <div class="tabs">
        <div class="tab active" id="apt-tab-upcoming">Upcoming Visits</div>
        <div class="tab" id="apt-tab-history">Visit Logs & History</div>
      </div>

      <div class="card">
        <div class="card-body">
          <div id="apt-list-container">
          </div>
        </div>
      </div>
    `;
  }

  function renderPrescriptions() {
    return `
      <div class="bento">
        <div>
          <div class="sec-head"><div class="sec-title">Current Medications</div></div>
          ${PRESCRIPTIONS.map(rx => `
            <div class="card rx-card-full" style="margin-bottom:16px;padding:24px">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:14px;border-bottom:1.5px solid var(--border-light);padding-bottom:14px">
                <div>
                  <h3 style="font-family:'Outfit';font-weight:700">${rx.diagnosis}</h3>
                  <div style="font-size:13px;color:var(--text-secondary);margin-top:2px">Prescribed by <strong>${rx.doctorName}</strong> (${rx.specialty}) • Issued on ${rx.date}</div>
                </div>
                <span class="badge badge-teal">Active</span>
              </div>
              <table class="tbl" style="margin-bottom:14px">
                <thead>
                  <tr>
                    <th>Medication Name</th>
                    <th>Dosage</th>
                    <th>Frequency</th>
                    <th>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  ${rx.medicines.map(m => `
                    <tr>
                      <td style="font-weight:600;color:var(--primary)">${m.name}</td>
                      <td>${m.dosage}</td>
                      <td>${m.freq}</td>
                      <td>${m.duration}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
              <div style="background:var(--bg-pill);padding:12px 16px;border-radius:var(--radius-md);font-size:13px;color:var(--text-secondary)">
                <strong>Doctor Instructions:</strong> ${rx.instructions}
              </div>
              <div style="margin-top:16px;display:flex;gap:10px;justify-content:flex-end">
                <button class="btn btn-outline btn-sm btn-print-rx" data-rx-id="${rx.id}">📥 Download PDF</button>
                <button class="btn btn-fill btn-sm btn-buy-rx" data-rx-id="${rx.id}">🛒 Buy Medicines</button>
              </div>
            </div>
          `).join('')}
        </div>

        <div>
          <div class="card" style="padding:20px">
            <div class="card-header"><div class="sec-title">Medication Reminders</div></div>
            <div class="card-body">
              <div class="timeline">
                <div class="tl-item">
                  <div class="tl-dot"></div>
                  <div class="tl-text"><strong>Aspirin 75mg</strong> — 1 tab after breakfast</div>
                  <div class="tl-time">Morning (08:30 AM)</div>
                </div>
                <div class="tl-item">
                  <div class="tl-dot"></div>
                  <div class="tl-text"><strong>Calamine Lotion</strong> — apply thin layer</div>
                  <div class="tl-time">Afternoon (02:00 PM)</div>
                </div>
                <div class="tl-item">
                  <div class="tl-dot"></div>
                  <div class="tl-text"><strong>Cetirizine 10mg</strong> — 1 tab after dinner</div>
                  <div class="tl-time">Night (09:00 PM)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderReports() {
    return `
      <div class="bento">
        <div>
          <div class="sec-head"><div class="sec-title">Uploaded Records</div></div>
          <div class="card">
            <div class="card-body" style="padding: 8px 0;">
              <table class="tbl">
                <thead>
                  <tr>
                    <th>Report Name</th>
                    <th>Lab / Provider</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${REPORTS.map(rp => `
                    <tr>
                      <td>
                        <div style="display:flex;align-items:center;gap:10px">
                          <span style="font-size:20px">${rp.type === 'blood_test' ? '🩸' : rp.type === 'xray' ? '🦴' : '📋'}</span>
                          <div>
                            <div style="font-weight:600">${rp.name}</div>
                            <div style="font-size:11px;color:var(--text-tertiary)">${rp.notes}</div>
                          </div>
                        </div>
                      </td>
                      <td>${rp.lab}</td>
                      <td>${rp.date}</td>
                      <td><span class="badge badge-green">Verified</span></td>
                      <td><button class="btn btn-outline btn-sm" onclick="showToast('Loading digital document...', '📂')">View</button></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div>
          <div class="card">
            <div class="card-header"><div class="sec-title">Upload New Records</div></div>
            <div class="card-body">
              <div style="border:2px dashed var(--border-default);border-radius:var(--radius-lg);padding:32px 20px;text-align:center;color:var(--text-secondary);cursor:pointer;background:var(--bg-cream)" id="drop-zone">
                <div style="font-size:38px;margin-bottom:10px">📁</div>
                <div style="font-size:14px;font-weight:600;color:var(--text-primary)">Drag and drop medical PDF/image</div>
                <div style="font-size:11px;color:var(--text-tertiary);margin-top:4px">Support PDF, JPEG, PNG up to 10MB</div>
              </div>
              <div class="form-group" style="margin-top:16px">
                <label class="form-label">Report Category</label>
                <select id="sel-report-type">
                  <option value="blood_test">Blood Test</option>
                  <option value="xray">X-Ray</option>
                  <option value="ecg">ECG</option>
                  <option value="other">Other Reports</option>
                </select>
              </div>
              <button class="btn btn-fill btn-pill" style="width:100%" id="btn-upload-file">Select file to upload</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderPharmacy() {
    let filtered = MEDICINES;
    
    if (searchQuery) {
      filtered = filtered.filter(m => 
        m.name.toLowerCase().includes(searchQuery) || 
        m.mfg.toLowerCase().includes(searchQuery)
      );
    }

    return `
      <div class="sec-head">
        <div class="sec-title">Pharmacy Marketplace</div>
        <div style="display:flex;align-items:center;gap:12px">
          <span style="font-size:14px;font-weight:600;color:var(--primary)" id="cart-indicator">Cart: 0 items</span>
          <button class="btn btn-fill btn-sm btn-pill" id="btn-checkout">Checkout Cart</button>
        </div>
      </div>

      ${filtered.length === 0 ? `
        <div class="empty" style="text-align:center;padding:40px;color:var(--text-secondary)">
          <div class="empty-icon" style="font-size:48px;margin-bottom:12px">🛒</div>
          <div class="empty-title" style="font-size:18px;font-weight:700;color:var(--text-primary)">No medicines found</div>
          <div class="empty-desc" style="font-size:13px;margin-top:4px">We couldn't find any medications matching "${searchQuery}".</div>
        </div>
      ` : `
        <div class="doc-grid">
          ${filtered.map(m => `
            <div class="card med-card" data-med-id="${m.id}">
              <div class="med-img" style="display:flex;align-items:center;justify-content:center;height:80px;background:var(--bg-pill);border-radius:var(--radius-md);margin-bottom:10px;overflow:hidden">
                ${m.image ? `<img src="${m.image}" alt="${m.name}" style="width:100%;height:100%;object-fit:cover">` : `<span style="font-size:32px">${m.icon}</span>`}
              </div>
              <div style="flex:1">
                <div class="med-name">${m.name}</div>
                <div class="med-mfg">Mfg: ${m.mfg} • ${m.pack}</div>
                <div class="med-price">${formatCurrency(m.price)}</div>
                <div style="margin-top:10px;display:flex;align-items:center;justify-content:space-between">
                  ${m.rx ? '<span class="badge badge-amber" style="padding:2px 6px;font-size:10px">Requires Rx</span>' : '<span></span>'}
                  <button class="btn btn-outline btn-sm btn-add-cart" data-med-id="${m.id}">Add +</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `}
    `;
  }

  function renderTelemedicine() {
    return `
      <div class="bento">
        <div>
          <div class="sec-head"><div class="sec-title">Active Consultation Room</div></div>
          <div class="vc-container" style="position:relative;background:#111827;border-radius:16px;overflow:hidden;min-height:360px;display:flex;align-items:center;justify-content:center">
            <video id="vc-webcam" autoplay playsinline muted style="width:100%;height:100%;object-fit:cover;display:none;position:absolute;top:0;left:0;z-index:1"></video>
            <div class="vc-placeholder" style="z-index:2;position:relative;text-align:center;color:#fff">
              <div class="vc-placeholder-icon" style="font-size:48px;margin-bottom:8px">📹</div>
              <h3>Consultation Video Stream</h3>
              <p style="font-size:13px;opacity:0.8;margin-top:4px">Launch room below to request camera access & start live video call</p>
            </div>
            <div class="vc-controls" style="z-index:3;position:absolute;bottom:16px;left:50%;transform:translateX(-50%);display:flex;gap:12px;background:rgba(0,0,0,0.6);padding:8px 16px;border-radius:99px;backdrop-filter:blur(8px)">
              <button class="vc-btn mic" id="vc-mic" title="Toggle Microphone">🎙️</button>
              <button class="vc-btn cam" id="vc-cam" title="Toggle Camera">📷</button>
              <button class="vc-btn end" id="vc-hangup" title="End Call">🛑</button>
            </div>
          </div>
          <div style="margin-top:16px;display:flex;gap:10px;justify-content:center">
            <button class="btn btn-fill btn-pill" id="btn-launch-call">Launch Video Consultation</button>
          </div>
        </div>

        <div>
          <div class="card">
            <div class="card-header"><div class="sec-title">Virtual Care History</div></div>
            <div class="card-body" style="padding: 8px 0;">
              <table class="tbl">
                <tbody>
                  <tr>
                    <td>
                      <div style="font-weight:600">Dr. Arjun Mehta</div>
                      <div style="font-size:11px;color:var(--text-tertiary)">Orthopedics • Jul 14</div>
                    </td>
                    <td>18 min</td>
                    <td><span class="badge badge-gray">Completed</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div style="font-weight:600">Dr. Rahul Kumar</div>
                      <div style="font-size:11px;color:var(--text-tertiary)">Pediatrics • Jul 05</div>
                    </td>
                    <td>12 min</td>
                    <td><span class="badge badge-gray">Completed</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderPayments() {
    const totalSpent = PAYMENTS.reduce((sum, p) => p.status === 'success' ? sum + p.amount : sum, 0);
    const successful = PAYMENTS.filter(p => p.status === 'success').reduce((sum, p) => sum + p.amount, 0);
    const pending = PAYMENTS.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0);

    return `
      <div class="tiles">
        <div class="card tile">
          <div class="tile-icon teal">💳</div>
          <div class="tile-label">Total Health Spends</div>
          <div class="tile-value">${formatCurrency(totalSpent)}</div>
        </div>
        <div class="card tile">
          <div class="tile-icon green">✅</div>
          <div class="tile-label">Successful Settlements</div>
          <div class="tile-value">${formatCurrency(successful)}</div>
        </div>
        <div class="card tile">
          <div class="tile-icon amber">⚠️</div>
          <div class="tile-label">Pending Billing</div>
          <div class="tile-value">${formatCurrency(pending)}</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><div class="sec-title">All Transactions</div></div>
        <div class="card-body" style="padding:8px 0">
          <table class="tbl">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Details</th>
                <th>Payment Method</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${PAYMENTS.map(p => `
                <tr>
                  <td style="font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--text-tertiary)">${p.txn || 'PENDING'}</td>
                  <td>
                    <div style="font-weight:600">${p.desc}</div>
                    <div style="font-size:11px;color:var(--text-tertiary)">${p.date}</div>
                  </td>
                  <td>${p.method}</td>
                  <td style="font-weight:700;color:var(--primary)">${formatCurrency(p.amount)}</td>
                  <td><span class="badge badge-${p.status === 'success' ? 'green' : p.status === 'pending' ? 'amber' : 'red'}">${p.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderNotifications() {
    return `
      <div class="sec-head">
        <div class="sec-title">Notifications</div>
        <button class="btn btn-ghost btn-sm" id="btn-mark-all-read">Mark all as read</button>
      </div>

      <div class="card">
        <div class="card-body" style="padding: 8px 0;">
          ${NOTIFICATIONS.map(n => `
            <div class="notif-item ${n.read ? '' : 'unread'}" data-notif-id="${n.id}">
              <div class="notif-icon" style="background:var(--bg-pill)">${n.icon}</div>
              <div style="flex:1">
                <div class="notif-title">${n.title}</div>
                <div class="notif-msg">${n.msg}</div>
                <div class="notif-time">${n.time}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderAnalytics() {
    const maxVal = Math.max(...MONTHLY_SPEND.map(m => m.amount));
    return `
      <div class="bento">
        <div class="card">
          <div class="card-header"><div class="sec-title">Monthly Health Spends</div></div>
          <div class="card-body">
            <div style="display:flex;align-items:flex-end;gap:12px;height:180px;padding-top:20px">
              ${MONTHLY_SPEND.map(m => {
                const height = (m.amount / maxVal) * 100;
                return `
                  <div style="flex:1;text-align:center;display:flex;flex-direction:column;align-items:center;height:100%;justify-content:flex-end">
                    <div style="width:100%;height:${height}%;background:var(--primary);border-radius:4px 4px 0 0;min-height:5px" title="${formatCurrency(m.amount)}"></div>
                    <div style="font-size:11px;color:var(--text-secondary);margin-top:6px">${m.month}</div>
                    <div style="font-size:10px;font-family:'JetBrains Mono',monospace;color:var(--text-tertiary);margin-top:2px">${formatCurrency(m.amount)}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><div class="sec-title">Category Breakdown</div></div>
          <div class="card-body">
            <div class="donut" style="background:conic-gradient(#0d9488 0% 42%, #f59e0b 42% 66%, #2563eb 66% 82%, #7c3aed 82% 94%, #6b7280 94% 100%)">
              <div class="donut-hole">
                <div class="donut-val">₹20,800</div>
                <div class="donut-lbl">Total Spend</div>
              </div>
            </div>
            <div style="margin-top:20px;display:flex;flex-direction:column;gap:6px">
              ${CATEGORY_SPEND.map(c => `
                <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px">
                  <div style="display:flex;align-items:center;gap:6px">
                    <span style="width:8px;height:8px;border-radius:50%;background:${c.color}"></span>
                    <span>${c.cat}</span>
                  </div>
                  <span style="font-weight:600">${c.pct}% (${formatCurrency(c.amount)})</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderProfile() {
    return `
      <div class="bento">
        <div class="card" style="overflow:hidden">
          <div class="profile-banner"><div class="profile-banner-gradient"></div><div class="profile-banner-pattern"></div></div>
          <div class="profile-av-wrap"><div class="profile-av av" style="background:var(--primary)">${ME.initials}</div></div>
          <div class="card-body" style="padding-top:10px">
            <h2 class="profile-name">${ME.name}</h2>
            <div class="profile-email">${ME.email}</div>
            <div class="profile-stats">
              <div><div class="profile-stat-val">${ME.totalApts}</div><div class="profile-stat-lbl">Consults</div></div>
              <div><div class="profile-stat-val">${ME.activePrescriptions}</div><div class="profile-stat-lbl">Active Rx</div></div>
              <div><div class="profile-stat-val">${ME.blood}</div><div class="profile-stat-lbl">Blood Group</div></div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><div class="sec-title">Edit Personal Details</div></div>
          <div class="card-body">
            <div class="form-row">
              <div class="form-group"><label class="form-label">Full Name</label><input type="text" id="prof-name" value="${ME.name}"></div>
              <div class="form-group"><label class="form-label">Phone Number</label><input type="text" id="prof-phone" value="${ME.phone}"></div>
              <div class="form-group"><label class="form-label">City</label><input type="text" id="prof-city" value="${ME.city}"></div>
              <div class="form-group"><label class="form-label">State</label><input type="text" id="prof-state" value="${ME.state}"></div>
              <div class="form-group full"><label class="form-label">Address</label><input type="text" id="prof-address" value="${ME.address}"></div>
            </div>
            <button class="btn btn-fill btn-pill" id="btn-save-profile" style="width:100%;margin-top:10px">Save Changes</button>
          </div>
        </div>
      </div>

      <div class="card" style="margin-top:20px">
        <div class="card-header"><div class="sec-title">Preferences & Safety Settings</div></div>
        <div class="card-body">
          <div class="setting-row">
            <div><div class="setting-name">Email notifications</div><div class="setting-desc">Receive visit reminders on email</div></div>
            <div class="toggle on" id="toggle-email"></div>
          </div>
          <div class="setting-row">
            <div><div class="setting-name">SMS Reminders</div><div class="setting-desc">SMS alerts 2 hours before appointments</div></div>
            <div class="toggle on" id="toggle-sms"></div>
          </div>
          <div class="setting-row">
            <div><div class="setting-name">Two-Factor Authentication</div><div class="setting-desc">Secure your health logs with 2FA</div></div>
            <div class="toggle" id="toggle-2fa"></div>
          </div>
        </div>
      </div>
    `;
  }

  function renderAdmin() {
    return `
      <div class="admin-grid">
        <div class="card tile">
          <div class="tile-label">Total Active Users</div>
          <div class="tile-value">${ADMIN_STATS.totalUsers}</div>
        </div>
        <div class="card tile">
          <div class="tile-label">Verified Medical Staff</div>
          <div class="tile-value">${ADMIN_STATS.totalDocs}</div>
        </div>
        <div class="card tile">
          <div class="tile-label">Consultations Handled</div>
          <div class="tile-value">${ADMIN_STATS.totalApts}</div>
        </div>
        <div class="card tile">
          <div class="tile-label">Monthly Gross Revenue</div>
          <div class="tile-value">₹28.5L</div>
        </div>
      </div>

      <div class="bento">
        <div class="card">
          <div class="card-header"><div class="sec-title">Pending Doctor Credentials Verification</div></div>
          <div class="card-body" style="padding:8px 0">
            <table class="tbl">
              <thead>
                <tr>
                  <th>Medical practitioner</th>
                  <th>Credentials</th>
                  <th>Submitted</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div style="font-weight:600">Dr. Vikram Desai</div>
                    <div style="font-size:11px;color:var(--text-tertiary)">Ophthalmology</div>
                  </td>
                  <td>MCI-98124 (MD)</td>
                  <td>1 day ago</td>
                  <td><button class="btn btn-fill btn-sm btn-pill" onclick="showToast('Doctor credentials verified successfully', '🛡️')">Verify</button></td>
                </tr>
                <tr>
                  <td>
                    <div style="font-weight:600">Dr. Kavitha Rao</div>
                    <div style="font-size:11px;color:var(--text-tertiary)">Dentistry</div>
                  </td>
                  <td>DCI-78456 (MDS)</td>
                  <td>3 days ago</td>
                  <td><button class="btn btn-fill btn-sm btn-pill" onclick="showToast('Doctor credentials verified successfully', '🛡️')">Verify</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><div class="sec-title">Flagged Reviews</div></div>
          <div class="card-body" style="padding:8px 0">
            <table class="tbl">
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Comment</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Dr. Sneha Reddy</td>
                  <td style="font-style:italic">"Long waiting time..."</td>
                  <td><button class="btn btn-outline btn-sm" onclick="showToast('Review approved', '✅')">Approve</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderAppointmentList(filter) {
    const listContainer = $('#apt-list-container');
    if (!listContainer) return;

    let filtered = [];
    if (filter === 'upcoming') {
      filtered = APPOINTMENTS.filter(a => a.status === 'confirmed' || a.status === 'booked');
    } else {
      filtered = APPOINTMENTS.filter(a => a.status === 'completed' || a.status === 'cancelled');
    }

    if (filtered.length === 0) {
      listContainer.innerHTML = `
        <div class="empty">
          <div class="empty-icon">📅</div>
          <div class="empty-title">No appointments found</div>
          <div class="empty-desc">There are no appointments registered under this status.</div>
        </div>
      `;
      return;
    }

    listContainer.innerHTML = `
      <table class="tbl">
        <thead>
          <tr>
            <th>Consultant</th>
            <th>Type</th>
            <th>Schedule Date & Time</th>
            <th>Symptoms</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.map(a => {
            const doc = getDoctorById(a.doctorId);
            const spec = getSpecialtyById(doc.specialty);
            return `
              <tr>
                <td>
                  <div style="display:flex;align-items:center;gap:10px">
                    <div class="av av-sm" style="background:${spec.color}">${doc.initials}</div>
                    <div>
                      <div style="font-weight:600">${doc.name}</div>
                      <div style="font-size:11px;color:var(--text-tertiary)">${spec.name}</div>
                    </div>
                  </div>
                </td>
                <td><span class="badge badge-gray">${a.type}</span></td>
                <td><span style="font-family:'JetBrains Mono',monospace">${a.date} at ${a.time}</span></td>
                <td style="max-width:180px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" title="${a.symptoms}">${a.symptoms}</td>
                <td><span class="badge badge-${a.status === 'confirmed' || a.status === 'booked' ? 'teal' : a.status === 'completed' ? 'green' : 'red'}">${a.status}</span></td>
                <td>
                  ${a.status === 'confirmed' || a.status === 'booked' ? `
                    <div style="display:flex;gap:6px">
                      <button class="btn btn-outline btn-sm btn-reschedule" data-apt-id="${a.id}">Reschedule</button>
                      <button class="btn btn-ghost btn-sm btn-cancel-apt" style="color:var(--danger)" data-apt-id="${a.id}">Cancel</button>
                    </div>
                  ` : `
                    <button class="btn btn-outline btn-sm btn-rebook" data-doc-id="${doc.id}">Rebook Visit</button>
                  `}
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `;

    $$('.btn-reschedule').forEach(btn => {
      btn.onclick = () => showRescheduleModal(btn.dataset.aptId);
    });
    $$('.btn-cancel-apt').forEach(btn => {
      btn.onclick = () => showCancelModal(btn.dataset.aptId);
    });
    $$('.btn-rebook').forEach(btn => {
      btn.onclick = () => showBookingModal(btn.dataset.docId);
    });
  }

  function showBookingModal(docId) {
    const doc = getDoctorById(docId);
    const spec = getSpecialtyById(doc.specialty);

    const bodyHtml = `
      <div style="display:flex;gap:12px;margin-bottom:18px;align-items:center">
        <div class="av av-lg" style="background:${spec.color}">${doc.initials}</div>
        <div>
          <h4 style="font-family:'Outfit';font-weight:700">${doc.name}</h4>
          <div style="font-size:12px;color:var(--text-secondary)">${spec.name} • ${doc.clinic}</div>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Consultation Date</label>
        <input type="date" id="book-date" value="2026-07-20" min="2026-07-17">
      </div>
      <div class="form-group">
        <label class="form-label">Select Available Slot</label>
        <div class="slot-grid">
          ${AVAILABLE_SLOTS.map(s => {
            const isBooked = BOOKED_SLOTS.includes(s);
            return `<div class="slot ${isBooked ? 'booked' : ''}" data-slot="${s}">${s}</div>`;
          }).join('')}
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Symptoms / Reason for Visit</label>
        <input type="text" id="book-symptoms" placeholder="e.g. Cough, sore throat, regular checkup">
      </div>
      <div class="form-group">
        <label class="form-label">Type of Consultation</label>
        <div style="display:flex;gap:10px">
          <label style="display:flex;align-items:center;gap:6px;font-size:13px;cursor:pointer"><input type="radio" name="book-type" value="in-person" checked> 🏥 In-person Clinic Visit</label>
          <label style="display:flex;align-items:center;gap:6px;font-size:13px;cursor:pointer"><input type="radio" name="book-type" value="video"> 📹 HD Video Call</label>
        </div>
      </div>
    `;

    const footerHtml = `
      <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
      <button class="btn btn-fill" id="btn-submit-booking">Secure Payment & Book</button>
    `;

    showModal('Book Appointment Slot', bodyHtml, footerHtml);

    let selectedSlot = '';
    $$('.slot').forEach(el => {
      if (el.classList.contains('booked')) return;
      el.onclick = () => {
        $$('.slot').forEach(s => s.classList.remove('active'));
        el.classList.add('active');
        selectedSlot = el.dataset.slot;
      };
    });

    $('#btn-submit-booking').onclick = async () => {
      const date = $('#book-date').value;
      const symptoms = $('#book-symptoms').value;
      const type = $('input[name="book-type"]:checked').value;

      if (!selectedSlot) {
        showToast('Please select a time slot', '⚠️');
        return;
      }
      if (!symptoms) {
        showToast('Please describe your symptoms', '⚠️');
        return;
      }

      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/v1/appointments', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ doctorId: doc.id, date, time: selectedSlot, type, symptoms })
        });
        const json = await res.json();
        if (json.success) {
          closeModal();
          showToast('Appointment and payment processed successfully!', '🎉');
          await navigateTo('appointments');
        } else {
          showToast(json.message || 'Booking failed', '⚠️');
        }
      } catch (err) {
        showToast('Network error during booking', '⚠️');
      }
    };
  }

  function showRescheduleModal(aptId) {
    const apt = APPOINTMENTS.find(a => a.id === aptId);
    const doc = getDoctorById(apt.doctorId);

    const bodyHtml = `
      <p style="font-size:13px;color:var(--text-secondary);margin-bottom:14px">Rescheduling visit with <strong>${doc.name}</strong></p>
      <div class="form-group">
        <label class="form-label">New Date</label>
        <input type="date" id="resched-date" value="${apt.date}" min="2026-07-17">
      </div>
      <div class="form-group">
        <label class="form-label">Select Available Slot</label>
        <div class="slot-grid">
          ${AVAILABLE_SLOTS.map(s => {
            const isBooked = BOOKED_SLOTS.includes(s);
            return `<div class="slot ${s === apt.time ? 'active' : ''} ${isBooked ? 'booked' : ''}" data-slot="${s}">${s}</div>`;
          }).join('')}
        </div>
      </div>
    `;

    const footerHtml = `
      <button class="btn btn-outline" onclick="closeModal()">Keep Current</button>
      <button class="btn btn-fill" id="btn-submit-reschedule">Confirm Reschedule</button>
    `;

    showModal('Reschedule Appointment', bodyHtml, footerHtml);

    let selectedSlot = apt.time;
    $$('.slot').forEach(el => {
      if (el.classList.contains('booked')) return;
      el.onclick = () => {
        $$('.slot').forEach(s => s.classList.remove('active'));
        el.classList.add('active');
        selectedSlot = el.dataset.slot;
      };
    });

    $('#btn-submit-reschedule').onclick = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`http://localhost:5000/api/v1/appointments/${apt.id}/reschedule`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ newDate: $('#resched-date').value, newTime: selectedSlot })
        });
        const json = await res.json();
        if (json.success) {
          closeModal();
          showToast('Appointment rescheduled successfully', '📅');
          await syncDatabaseData();
          renderAppointmentList('upcoming');
        }
      } catch (err) {
        showToast('Error rescheduling appointment', '⚠️');
      }
    };
  }

  function showCancelModal(aptId) {
    const apt = APPOINTMENTS.find(a => a.id === aptId);
    const doc = getDoctorById(apt.doctorId);

    const bodyHtml = `
      <p style="font-size:14px;color:var(--text-secondary);margin-bottom:14px">Are you sure you want to cancel your visit with <strong>${doc.name}</strong>?</p>
      <div class="form-group">
        <label class="form-label">Cancellation Reason</label>
        <select id="cancel-reason">
          <option>Schedule conflict</option>
          <option>Consulted another practitioner</option>
          <option>Feeling better</option>
          <option>Other personal reasons</option>
        </select>
      </div>
    `;

    const footerHtml = `
      <button class="btn btn-outline" onclick="closeModal()">Keep Visit</button>
      <button class="btn btn-danger" id="btn-submit-cancel">Cancel Visit</button>
    `;

    showModal('Cancel Appointment', bodyHtml, footerHtml);

    $('#btn-submit-cancel').onclick = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`http://localhost:5000/api/v1/appointments/${apt.id}/cancel`, {
          method: 'PUT',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const json = await res.json();
        if (json.success) {
          closeModal();
          showToast('Appointment cancelled successfully', '🗑️');
          await syncDatabaseData();
          renderAppointmentList('upcoming');
        }
      } catch (err) {
        showToast('Error cancelling appointment', '⚠️');
      }
    };
  }

  function showCheckoutModal() {
    if (cart.length === 0) {
      showToast('Cart is empty', '⚠️');
      return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    const bodyHtml = `
      <h3 style="font-family:'Outfit';font-weight:700;margin-bottom:14px">Checkout Summary</h3>
      <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:18px">
        ${cart.map(item => `
          <div style="display:flex;justify-content:space-between;font-size:13px">
            <span>${item.name} (${item.pack})</span>
            <span style="font-weight:600">${formatCurrency(item.price)}</span>
          </div>
        `).join('')}
        <div style="border-top:1.5px solid var(--border-light);padding-top:10px;display:flex;justify-content:space-between;font-weight:700;font-size:15px">
          <span>Total Order Value</span>
          <span>${formatCurrency(total)}</span>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Shipping / Delivery Address</label>
        <input type="text" id="ship-address" value="${ME.address}">
      </div>
      <div class="form-group">
        <label class="form-label">Payment Mode</label>
        <div class="pay-methods">
          <div class="pay-method sel" data-pay="upi"><div class="pay-method-icon">📱</div><div class="pay-method-name">UPI</div></div>
          <div class="pay-method" data-pay="card"><div class="pay-method-icon">💳</div><div class="pay-method-name">Card</div></div>
          <div class="pay-method" data-pay="cash"><div class="pay-method-icon">💵</div><div class="pay-method-name">COD</div></div>
        </div>
      </div>
    `;

    const footerHtml = `
      <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
      <button class="btn btn-fill" id="btn-submit-order">Confirm & Settle</button>
    `;

    showModal('Secure Checkout', bodyHtml, footerHtml);

    $$('.pay-method').forEach(el => {
      el.onclick = () => {
        $$('.pay-method').forEach(m => m.classList.remove('sel'));
        el.classList.add('sel');
      };
    });

    $('#btn-submit-order').onclick = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/v1/pharmacy/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            items: cart.map(i => `${i.name} (${i.pack})`),
            total: total
          })
        });
        const json = await res.json();
        if (json.success) {
          cart = [];
          updateCartIndicator();
          closeModal();
          showToast('Order placed successfully!', '🎉');
          await navigateTo('payments');
        }
      } catch (err) {
        showToast('Error during checkout', '⚠️');
      }
    };
  }

  function newDateString() {
    return new Date().toISOString().split('T')[0];
  }

  function updateCartIndicator() {
    const ind = $('#cart-indicator');
    if (ind) {
      ind.textContent = `Cart: ${cart.length} items (${formatCurrency(cart.reduce((s, i) => s + i.price, 0))})`;
    }
  }

  function attachListeners(page) {
    if (page === 'dashboard') {
      $('#qa-find-doc').onclick = () => navigateTo('doctors');
      $('#qa-upload-report').onclick = () => navigateTo('reports');
      $('#qa-order-meds').onclick = () => navigateTo('pharmacy');
      $('#qa-start-consult').onclick = () => navigateTo('telemedicine');
      $('#btn-view-all-rx').onclick = () => navigateTo('prescriptions');

      $$('.rx-card').forEach(card => {
        card.onclick = () => navigateTo('prescriptions');
      });

      $$('.apt-item').forEach(item => {
        item.onclick = () => navigateTo('appointments');
      });
    }

    if (page === 'doctors') {
      $$('.spec-pill').forEach(pill => {
        pill.onclick = () => {
          selectedSpecialty = pill.dataset.spec;
          navigateTo('doctors');
        };
      });

      $$('.btn-book-doc').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          showBookingModal(btn.dataset.docId);
        };
      });

      $$('.doc-card').forEach(card => {
        card.onclick = () => {
          const doc = getDoctorById(card.dataset.docId);
          showModal(
            `Doctor Profile — ${doc.name}`,
            `
              <p style="font-size:13px;color:var(--text-secondary);margin-bottom:10px">${doc.qualification} • ${doc.experience} Years Experience</p>
              <p style="font-size:14px;line-height:1.5;margin-bottom:14px">${doc.bio}</p>
              <div style="background:var(--bg-pill);padding:12px;border-radius:var(--radius-md)">
                <div style="font-size:12px;font-weight:600">CLINIC / FACILITY ADDRESS</div>
                <div style="font-size:13px;margin-top:2px;color:var(--text-secondary)">${doc.clinic} (${doc.city})</div>
              </div>
            `,
            `<button class="btn btn-outline" onclick="closeModal()">Close</button>
             <button class="btn btn-fill" onclick="window.showBookingModal('${doc.id}')">Book Appointment</button>`
          );
        };
      });
    }

    if (page === 'appointments') {
      renderAppointmentList('upcoming');
      $('#apt-tab-upcoming').onclick = (e) => {
        $$('.tab').forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
        renderAppointmentList('upcoming');
      };
      $('#apt-tab-history').onclick = (e) => {
        $$('.tab').forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
        renderAppointmentList('history');
      };
    }

    if (page === 'prescriptions') {
      $$('.btn-buy-rx').forEach(btn => {
        btn.onclick = () => {
          const rx = PRESCRIPTIONS.find(r => r.id === btn.dataset.rxId);
          rx.medicines.forEach(m => {
            const catalogItem = MEDICINES.find(cat => cat.name.toLowerCase().includes(m.name.split(' ')[0].toLowerCase())) || MEDICINES[0];
            cart.push(catalogItem);
          });
          showToast('Added prescribed medicines to cart!', '🛒');
          navigateTo('pharmacy');
        };
      });

      $$('.btn-print-rx').forEach(btn => {
        btn.onclick = () => showToast('Generating secure PDF download...', '🖨️');
      });
    }

    if (page === 'reports') {
      $('#btn-upload-file').onclick = async () => {
        const type = $('#sel-report-type').value;
        const name = type === 'blood_test' ? 'Complete Blood Count (CBC)' : type === 'xray' ? 'Knee X-Ray (Both)' : type === 'ecg' ? 'ECG Report' : 'Medical Report';
        const lab = 'City Diagnostics';
        const date = new Date().toISOString().split('T')[0];

        try {
          const token = localStorage.getItem('token');
          const res = await fetch('http://localhost:5000/api/v1/reports', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ type, name, lab, date, notes: 'Uploaded file report' })
          });
          const json = await res.json();
          if (json.success) {
            showToast('Report uploaded and registered successfully!', '🎉');
            await navigateTo('reports');
          }
        } catch (err) {
          showToast('Error uploading report', '⚠️');
        }
      };

      $('#drop-zone').onclick = () => {
        showToast('Upload initiated...', '📂');
      };
    }

    if (page === 'pharmacy') {
      updateCartIndicator();

      $$('.btn-add-cart').forEach(btn => {
        btn.onclick = () => {
          const med = MEDICINES.find(m => m.id === btn.dataset.medId);
          cart.push(med);
          updateCartIndicator();
          showToast(`${med.name} added to cart`, '🛒');
        };
      });

      $('#btn-checkout').onclick = () => {
        showCheckoutModal();
      };
    }

    if (page === 'telemedicine') {
      let activeStream = null;
      let isCamOn = true;
      let isMicOn = true;

      const videoEl = $('#vc-webcam');
      const placeholder = $('.vc-placeholder');

      $('#btn-launch-call').onclick = async () => {
        try {
          if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            showToast('Requesting camera & microphone access...', '🎥');
            activeStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            
            if (videoEl) {
              videoEl.srcObject = activeStream;
              videoEl.style.display = 'block';
            }
            if (placeholder) {
              placeholder.style.display = 'none';
            }
            showToast('Camera connected! Consultation room active.', '📹');
          } else {
            showToast('Webcam access not supported by browser', '⚠️');
          }
        } catch (err) {
          console.error('Webcam access error:', err);
          showToast('Camera access denied or device unavailable', '⚠️');
        }
      };

      $('#vc-hangup').onclick = () => {
        if (activeStream) {
          activeStream.getTracks().forEach(track => track.stop());
          activeStream = null;
        }
        if (videoEl) {
          videoEl.style.display = 'none';
          videoEl.srcObject = null;
        }
        if (placeholder) {
          placeholder.style.display = 'block';
        }
        showToast('Consultation ended', '🛑');
      };

      $('#vc-mic').onclick = () => {
        if (activeStream) {
          const audioTrack = activeStream.getAudioTracks()[0];
          if (audioTrack) {
            isMicOn = !isMicOn;
            audioTrack.enabled = isMicOn;
            showToast(`Microphone ${isMicOn ? 'Unmuted' : 'Muted'}`, isMicOn ? '🎙️' : '🔇');
          }
        }
      };

      $('#vc-cam').onclick = () => {
        if (activeStream) {
          const videoTrack = activeStream.getVideoTracks()[0];
          if (videoTrack) {
            isCamOn = !isCamOn;
            videoTrack.enabled = isCamOn;
            showToast(`Camera ${isCamOn ? 'Enabled' : 'Disabled'}`, isCamOn ? '📷' : '🚫');
          }
        }
      };
    }

    if (page === 'profile') {
      $('#btn-save-profile').onclick = async () => {
        const name = $('#prof-name').value;
        const phone = $('#prof-phone').value;
        const city = $('#prof-city').value;
        const state = $('#prof-state').value;
        const address = $('#prof-address').value;

        try {
          const token = localStorage.getItem('token');
          const res = await fetch('http://localhost:5000/api/v1/auth/profile', {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ name, phone, city, state, address })
          });
          const json = await res.json();
          if (json.success) {
            Object.assign(ME, json.data);
            $('#ri-avatar').textContent = ME.name.split(' ').map(n => n[0]).join('');
            showToast('Profile credentials updated successfully', '✅');
            await navigateTo('profile');
          }
        } catch (err) {
          showToast('Error saving profile changes', '⚠️');
        }
      };

      $$('.toggle').forEach(el => {
        el.onclick = () => el.classList.toggle('on');
      });
    }

    if (page === 'notifications') {
      $('#btn-mark-all-read').onclick = async () => {
        try {
          const token = localStorage.getItem('token');
          const res = await fetch('http://localhost:5000/api/v1/notifications/mark-all-read', {
            method: 'PUT',
            headers: { 'Authorization': `Bearer ${token}` }
          });
          const json = await res.json();
          if (json.success) {
            $$('.notif-item').forEach(item => item.classList.remove('unread'));
            showToast('All notifications marked as read', '✅');
            await syncDatabaseData();
          }
        } catch (err) {
          showToast('Error updating notification statuses', '⚠️');
        }
      };
    }
  }

  function toggleMobileSidebar() {
    mobileSidebarOpen = !mobileSidebarOpen;
    $('#rail').classList.toggle('open', mobileSidebarOpen);
    $('#rail-overlay').classList.toggle('show', mobileSidebarOpen);
  }

  async function handleLogin() {
    const email = $('#inp-email').value;
    const password = $('#inp-pass').value;

    if (email && password) {
      try {
        const res = await fetch('http://localhost:5000/api/v1/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const json = await res.json();
        if (json.success) {
          localStorage.getItem('token', json.data.token);
          isLoggedIn = true;
          $('#login-page').style.display = 'none';
          $('#app').style.display = 'flex';
          
          await syncDatabaseData();
          
          await navigateTo('dashboard');
          showToast(`Welcome back, ${ME.name.split(' ')[0]}!`, '👋');
        } else {
          showToast(json.message || 'Invalid credentials', '⚠️');
        }
      } catch (err) {
        showToast('Server connection failed', '⚠️');
      }
    } else {
      showToast('Please enter your credentials', '⚠️');
    }
  }

  async function handleSignup() {
    const name = $('#reg-name').value.trim();
    const email = $('#reg-email').value.trim();
    const phone = $('#reg-phone').value.trim();
    const password = $('#reg-pass').value.trim();

    if (name && email && phone && password) {
      try {
        const res = await fetch('http://localhost:5000/api/v1/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, phone, password })
        });
        const json = await res.json();
        if (json.success) {
          showToast('Registration successful! Please login.', '🎉');
          $('#inp-email').value = email;
          $('#inp-pass').value = password;
          $('#reg-name').value = '';
          $('#reg-email').value = '';
          $('#reg-phone').value = '';
          $('#reg-pass').value = '';
          $('#lt-login').click();
        } else {
          showToast(json.message || 'Registration failed', '⚠️');
        }
      } catch (err) {
        showToast('Server connection failed', '⚠️');
      }
    } else {
      showToast('Please fill out all fields', '⚠️');
    }
  }

  function init() {
    if (window.lucide) {
      lucide.createIcons();
    }
    $('#lt-login').onclick = () => {
      $('#lt-login').classList.add('active');
      $('#lt-register').classList.remove('active');
      $('#form-login').style.display = 'block';
      $('#form-register').style.display = 'none';
    };

    $('#lt-register').onclick = () => {
      $('#lt-register').classList.add('active');
      $('#lt-login').classList.remove('active');
      $('#form-register').style.display = 'block';
      $('#form-login').style.display = 'none';
    };

    $('#go-register').onclick = (e) => {
      e.preventDefault();
      $('#lt-register').click();
    };

    $('#btn-signin').onclick = handleLogin;
    $('#btn-signup').onclick = handleSignup;

    $$('.rail-item').forEach(item => {
      item.onclick = () => {
        if (item.dataset.p) navigateTo(item.dataset.p);
      };
    });

    $('#ri-avatar').onclick = () => navigateTo('profile');

    $('#hdr-book').onclick = () => navigateTo('doctors');
    $('#hdr-notif').onclick = () => navigateTo('notifications');

    $('#mob-toggle').onclick = toggleMobileSidebar;
    $('#rail-overlay').onclick = toggleMobileSidebar;

    const triggerSearch = () => {
      const val = $('#global-search').value;
      searchQuery = val.toLowerCase().trim();
      
      if (currentPage !== 'doctors' && currentPage !== 'pharmacy') {
        navigateTo('doctors', true);
      } else {
        renderPage(currentPage);
      }
    };

    $('#global-search').oninput = triggerSearch;
    $('#btn-global-search').onclick = triggerSearch;
  }

  window.showBookingModal = showBookingModal;
  window.navigateTo = navigateTo;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
