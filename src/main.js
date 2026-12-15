// The prototype stores all simulated data in memory so students can edit the experience without a backend.
import './styles.css';

const app = document.querySelector('#app');

// This view list keeps navigation, browser history, and the route manifest aligned.
const views = {
  '/': 'home',
  '/services': 'services',
  '/request-clearance': 'request',
  '/confirmation': 'confirmation',
  '/track-request': 'tracking',
  '/announcements': 'announcements',
  '/emergency': 'emergency',
  '/staff': 'staff'
};

// These records are intentionally fictional classroom data.
const services = [
  { icon: 'file', title: 'Barangay Clearance', description: 'For employment, school, travel, and other official needs.', meta: '2–3 working days', action: '/request-clearance', featured: true },
  { icon: 'badge', title: 'Certificates', description: 'Request residency, indigency, and good moral certificates.', meta: '1–2 working days', action: '/services' },
  { icon: 'building', title: 'Permits & Endorsements', description: 'Explore event, construction, and small business permits.', meta: '3–5 working days', action: '/services' },
  { icon: 'message', title: 'Complaints & Concerns', description: 'Report a neighborhood concern for staff review.', meta: 'Response within 24 hrs', action: '/services' },
  { icon: 'heart', title: 'Social Assistance', description: 'See available support programs and application guides.', meta: 'By appointment', action: '/services' },
  { icon: 'calendar', title: 'Community Reservations', description: 'Ask about the covered court and meeting hall schedule.', meta: 'Check availability', action: '/services' }
];

const announcements = [
  { category: 'Public notice', date: 'June 15, 2026', title: 'Barangay Hall service hours adjusted this Friday', text: 'The front desk will close at 3:00 PM for a staff training session. Online requests remain available for the walkthrough.', tone: 'clay' },
  { category: 'Community event', date: 'June 12, 2026', title: 'Youth council opens summer skills clinic', text: 'Free weekend sessions for digital basics, first aid, and community journalism start June 20.', tone: 'sage' },
  { category: 'Health advisory', date: 'June 09, 2026', title: 'Mobile health desk visits Zone 4', text: 'Residents may visit the covered court from 8:00 AM to 12:00 NN for basic screening and referrals.', tone: 'blue' },
  { category: 'Service update', date: 'June 06, 2026', title: 'New request tracking is now available', text: 'Keep your reference number to check the latest simulated status of a document request.', tone: 'gold' }
];

const emergencyContacts = [
  { icon: 'shield', label: 'Barangay Response Desk', number: '(02) 7000 0148', detail: 'For urgent neighborhood concerns and assistance.' },
  { icon: 'plus', label: 'Health Assistance', number: '(02) 7000 0120', detail: 'Health desk, first aid, and referral support.' },
  { icon: 'flame', label: 'Fire & Rescue', number: '160', detail: 'For fire and rescue emergencies.' },
  { icon: 'phone', label: 'Police Assistance', number: '117', detail: 'For immediate police assistance.' },
  { icon: 'cloud', label: 'Disaster Coordination', number: '(02) 7000 0199', detail: 'For flooding, evacuation, and severe weather updates.' }
];

const staffRequests = [
  { id: 'BSI-2026-0148', name: 'Alex Dela Cruz', type: 'Barangay Clearance', purpose: 'Employment requirement', submitted: 'Today, 9:42 AM', status: 'Submitted', tone: 'submitted', initials: 'AD' },
  { id: 'BSI-2026-0147', name: 'Jamie Reyes', type: 'Certificate of Residency', purpose: 'School enrollment', submitted: 'Today, 8:16 AM', status: 'Ready for Pickup', tone: 'ready', initials: 'JR' },
  { id: 'BSI-2026-0146', name: 'Priya Santos', type: 'Barangay Clearance', purpose: 'Local employment', submitted: 'Yesterday, 4:28 PM', status: 'Submitted', tone: 'submitted', initials: 'PS' },
  { id: 'BSI-2026-0145', name: 'Marco Villanueva', type: 'Indigency Certificate', purpose: 'Medical assistance', submitted: 'Yesterday, 1:05 PM', status: 'Completed', tone: 'complete', initials: 'MV' }
];

// This small state object powers the simulated confirmation, tracking, and staff update.
const state = {
  view: getViewFromHash(),
  submitted: false,
  requestStatus: 'Submitted',
  selectedRequest: 'BSI-2026-0148',
  staffFilter: 'All requests',
  toast: ''
};

// Inline SVG keeps the prototype dependency-free and makes icons easy to replace in VS Code.
function icon(name, size = 20) {
  const paths = {
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
    badge: '<path d="M12 3 5 6v5c0 4.5 2.7 8 7 10 4.3-2 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
    building: '<path d="M4 21V5l8-3 8 3v16M2 21h20M8 9h1m6 0h1M8 13h1m6 0h1M8 17h1m6 0h1"/>',
    calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    cloud: '<path d="M6 19h11a4 4 0 0 0 .6-7.9A6 6 0 0 0 6 9a5 5 0 0 0 0 10Z"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    flame: '<path d="M12 21c4 0 7-2.7 7-6.5 0-3.4-2-5.2-4.3-7.5-.3 2.2-1.5 3.3-2.7 4.2.2-3.5-1.2-5.7-3.2-7.2C8.3 7 5 9.8 5 14.4 5 18.1 8 21 12 21Z"/>',
    heart: '<path d="M20.8 8.8c0 5.5-8.8 10.2-8.8 10.2S3.2 14.3 3.2 8.8A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z"/>',
    home: '<path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-6h6v6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    leaf: '<path d="M20 4C10 4 5 8 5 14c0 3 2 5 5 5 6 0 10-5 10-15Z"/><path d="M4 21c2.3-4.3 5.5-7.1 10-9"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    message: '<path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8.7 8.7 0 0 1-4-.9L4 20l1.2-3.4A7.2 7.2 0 0 1 4 12c0-4.1 3.6-7.5 8-7.5s8 3.1 8 7Z"/>',
    minus: '<path d="M5 12h14"/>',
    phone: '<path d="M6.6 3.5 4 6.1c1.1 5.5 6.4 10.8 11.9 11.9l2.6-2.6-3.2-2.8-2.3 1.2a12.7 12.7 0 0 1-4.8-4.8l1.2-2.3-2.8-3.2Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',
    send: '<path d="m21 3-7.3 18-3.5-7.2L3 10.3 21 3Z"/><path d="M10.2 13.8 21 3"/>',
    settings: '<path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z"/><path d="m19.4 15 .1.1-1.5 2.6-.2-.1a2 2 0 0 0-2.3.1l-.1.1a2 2 0 0 0-.8 2v.2h-3v-.2a2 2 0 0 0-1.4-1.9 2 2 0 0 0-1.8.3l-.2.1-1.5-2.6.1-.1a2 2 0 0 0 .2-2.2l-.1-.2a2 2 0 0 0-1.8-1.1H5v-3h.2a2 2 0 0 0 1.8-1.2l.1-.2a2 2 0 0 0-.2-2.2l-.1-.1 1.5-2.6.2.1a2 2 0 0 0 2.3-.1l.1-.1a2 2 0 0 0 .8-2V2.5h3v.2a2 2 0 0 0 1.4 1.9 2 2 0 0 0 1.8-.3l.2-.1 1.5 2.6-.1.1a2 2 0 0 0-.2 2.2l.1.2a2 2 0 0 0 1.8 1.1h.2v3h-.2a2 2 0 0 0-1.8 1.2l-.1.2a2 2 0 0 0 .2 2.2Z"/>',
    shield: '<path d="M12 3 5 6v5c0 4.5 2.7 8 7 10 4.3-2 7-5.5 7-10V6l-7-3Z"/><path d="M12 8v4m0 4h.01"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/>',
    users: '<path d="M16 20v-1.5a4.5 4.5 0 0 0-9 0V20M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM19 11a3 3 0 0 0-1-5.8M20 20v-1.5a4.3 4.3 0 0 0-2.8-4"/>'
  };
  return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.info}</svg>`;
}

// Hash navigation makes each prototype screen easy to bookmark and keeps the browser back button useful.
function getViewFromHash() {
  const path = window.location.hash.replace('#', '') || '/';
  return views[path] ? path : '/';
}

function navigate(path) {
  const next = views[path] ? path : '/';
  window.location.hash = next;
  state.view = next;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showToast(message) {
  state.toast = message;
  render();
  window.setTimeout(() => {
    state.toast = '';
    render();
  }, 3200);
}

function statusTone(status) {
  if (status === 'Ready for Pickup') return 'ready';
  if (status === 'Under Review') return 'review';
  if (status === 'Completed') return 'complete';
  return 'submitted';
}

function statusPill(status) {
  return `<span class="status-pill ${statusTone(status)}"><span class="status-dot"></span>${status}</span>`;
}

function renderBrand() {
  return `<a class="brand" href="#/" data-route="/" aria-label="Barangay San Isidro Hub home">
    <span class="brand-seal"><span></span></span>
    <span><strong>SAN ISIDRO</strong><small>BARANGAY HUB</small></span>
  </a>`;
}

function navItem(path, label, iconName, section = '') {
  const active = state.view === path || (path === '/services' && state.view === '/request-clearance');
  return `<a class="nav-item ${active ? 'active' : ''}" href="#${path}" data-route="${path}">${icon(iconName, 18)}<span>${label}</span>${section === 'staff' ? '<span class="nav-badge">Staff</span>' : ''}</a>`;
}

function renderShell(content) {
  return `<div class="app-shell">
    <aside class="sidebar">
      <div class="sidebar-top">${renderBrand()}</div>
      <div class="sidebar-label">Resident services</div>
      <nav class="nav-list" aria-label="Resident navigation">
        ${navItem('/', 'Home', 'home')}
        ${navItem('/services', 'Services', 'file')}
        ${navItem('/track-request', 'Track a request', 'clock')}
        ${navItem('/announcements', 'Announcements', 'bell')}
        ${navItem('/emergency', 'Emergency contacts', 'shield')}
      </nav>
      <div class="sidebar-divider"></div>
      <div class="sidebar-label">For barangay staff</div>
      <nav class="nav-list" aria-label="Staff navigation">
        ${navItem('/staff', 'Staff dashboard', 'settings', 'staff')}
      </nav>
      <div class="sidebar-bottom">
        <div class="help-card">
          <div class="help-icon">${icon('message', 17)}</div>
          <strong>Need help?</strong>
          <p>Visit the front desk or call the response line.</p>
          <a href="#/emergency" data-route="/emergency">View contacts ${icon('arrow', 14)}</a>
        </div>
        <div class="sidebar-meta"><span class="live-dot"></span> Prototype mode <span class="info-mark" title="All data is fictional">i</span></div>
      </div>
    </aside>
    <div class="mobile-topbar">
      ${renderBrand()}<button class="icon-button mobile-menu-button" aria-label="Open navigation">${icon('menu', 22)}</button>
    </div>
    <main id="main-content" class="main-content">
      <div class="topbar">
        <div class="breadcrumb"><span>Barangay San Isidro</span><span class="breadcrumb-slash">/</span><strong>${pageTitle()}</strong></div>
        <div class="topbar-actions"><span class="status-online"><span class="live-dot"></span> Service desk online</span><button class="icon-button" aria-label="Notifications">${icon('bell', 19)}<span class="notification-dot"></span></button><div class="profile-chip"><span class="avatar">AD</span><span><strong>Alex Dela Cruz</strong><small>Resident account</small></span></div></div>
      </div>
      ${content}
    </main>
    ${state.toast ? `<div class="toast" role="status">${icon('check', 17)}<span>${state.toast}</span></div>` : ''}
  </div>`;
}

function pageTitle() {
  const titles = { '/': 'Resident home', '/services': 'Services', '/request-clearance': 'Request clearance', '/confirmation': 'Request confirmation', '/track-request': 'Track a request', '/announcements': 'Announcements', '/emergency': 'Emergency contacts', '/staff': 'Staff dashboard' };
  return titles[state.view] || 'Resident home';
}

function eyebrow(text) {
  return `<p class="eyebrow"><span class="eyebrow-line"></span>${text}</p>`;
}

function primaryButton(label, path, extra = '') {
  return `<a class="button button-primary ${extra}" href="#${path}" data-route="${path}">${label}${icon('arrow', 17)}</a>`;
}

function renderHome() {
  return renderShell(`<section class="page page-home">
    <div class="page-heading home-heading"><div>${eyebrow('Today at the barangay')}<h1>Good morning, Alex.</h1><p class="lede">Find a service, follow a request, or see what is happening around San Isidro.</p></div><div class="date-card"><span class="date-icon">${icon('calendar', 20)}</span><span><strong>Monday, June 15</strong><small>Barangay Hall open until 5:00 PM</small></span></div></div>
    <section class="hero-panel">
      <div class="hero-copy"><span class="hero-kicker">Resident services, made clear</span><h2>Know what happens next.</h2><p>Start a request online, see the documents you need, and keep your reference number close for updates.</p><div class="hero-actions">${primaryButton('Request a clearance', '/request-clearance')}<a class="text-link light" href="#/track-request" data-route="/track-request">Track an existing request ${icon('arrow', 15)}</a></div></div>
      <div class="hero-graphic"><div class="sun-disc"></div><div class="hill hill-back"></div><div class="hill hill-front"></div><span class="hero-seal">${icon('leaf', 22)}</span></div>
    </section>
    <section class="quick-grid" aria-label="Quick service summary"><div class="quick-stat"><span class="quick-icon green">${icon('file', 19)}</span><div><strong>6</strong><small>services available</small></div></div><div class="quick-stat"><span class="quick-icon orange">${icon('clock', 19)}</span><div><strong>2–3 days</strong><small>average clearance time</small></div></div><div class="quick-stat"><span class="quick-icon blue">${icon('message', 19)}</span><div><strong>24 hrs</strong><small>target concern response</small></div></div><div class="quick-stat"><span class="quick-icon gold">${icon('shield', 19)}</span><div><strong>24 / 7</strong><small>emergency information</small></div></div></section>
    <div class="content-grid home-grid">
      <section class="content-section service-section"><div class="section-heading"><div><span class="section-kicker">Start here</span><h2>Popular services</h2></div><a class="text-link" href="#/services" data-route="/services">View all services ${icon('arrow', 15)}</a></div><div class="service-list">${services.slice(0, 4).map(serviceCard).join('')}</div></section>
      <aside class="notice-column"><div class="section-heading"><div><span class="section-kicker">Keep informed</span><h2>Latest updates</h2></div><a class="text-link" href="#/announcements" data-route="/announcements">All updates ${icon('arrow', 15)}</a></div><div class="notice-list">${announcements.slice(0, 3).map(noticeRow).join('')}</div></aside>
    </div>
    <section class="emergency-strip"><div class="emergency-strip-icon">${icon('shield', 23)}</div><div><span class="section-kicker">Need urgent assistance?</span><h2>Emergency contacts are always one tap away.</h2></div><a class="button button-light" href="#/emergency" data-route="/emergency">View emergency contacts ${icon('arrow', 16)}</a></section>
  </section>`);
}

function serviceCard(service) {
  return `<article class="service-card ${service.featured ? 'featured' : ''}"><div class="service-card-icon">${icon(service.icon, 20)}</div><div class="service-card-body"><div class="card-topline"><h3>${service.title}</h3>${service.featured ? '<span class="mini-tag">Most requested</span>' : ''}</div><p>${service.description}</p><div class="card-footer"><span>${icon('clock', 14)} ${service.meta}</span><a href="#${service.action}" data-route="${service.action}" aria-label="Open ${service.title}">${icon('arrow', 16)}</a></div></div></article>`;
}

function noticeRow(item) {
  return `<article class="notice-row"><div class="notice-marker ${item.tone}"></div><div><div class="notice-meta"><span>${item.category}</span><time>${item.date}</time></div><h3>${item.title}</h3><p>${item.text}</p></div></article>`;
}

function renderServices() {
  return renderShell(`<section class="page"><div class="page-heading"><div>${eyebrow('Resident services')}<h1>What can we help you with?</h1><p class="lede">Choose a service to see the usual processing time and next steps.</p></div><div class="page-heading-note"><span class="live-dot"></span><strong>6 services available</strong><small>All sample workflows are simulated</small></div></div><div class="service-directory">${services.map(serviceCard).join('')}</div><section class="info-banner"><span class="info-banner-icon">${icon('info', 22)}</span><div><strong>Not sure which service to choose?</strong><p>Visit the barangay front desk during office hours and our staff can point you to the right form.</p></div><a class="text-link" href="#/emergency" data-route="/emergency">See contact details ${icon('arrow', 15)}</a></section></section>`);
}

function renderRequest() {
  return renderShell(`<section class="page"><div class="page-heading request-heading"><div>${eyebrow('Step 1 of 3')}<h1>Request a barangay clearance</h1><p class="lede">Tell us what you need the document for. This prototype does not store or submit real personal information.</p></div><span class="prototype-badge">${icon('info', 15)} Fictional form</span></div><div class="progress-steps"><div class="progress-step active"><span>1</span><strong>Request details</strong></div><div class="progress-line"></div><div class="progress-step"><span>2</span><strong>Confirmation</strong></div><div class="progress-line"></div><div class="progress-step"><span>3</span><strong>Track request</strong></div></div><form id="clearance-form" class="request-layout"><div class="form-card"><div class="form-card-heading"><div><span class="section-kicker">Applicant information</span><h2>Who is requesting?</h2></div><span class="required-note">* Required</span></div><div class="form-grid"><label class="field"><span>Full name <em>*</em></span><input type="text" name="name" value="Alex Dela Cruz" required /><small>Use a fictional name for this prototype.</small></label><label class="field"><span>Mobile number <em>*</em></span><input type="tel" name="mobile" value="0917 000 0148" required /></label><label class="field"><span>Zone / purok <em>*</em></span><select name="zone" required><option>Zone 3 · Sampaguita Street</option><option>Zone 1 · Mabini Avenue</option><option>Zone 2 · Riverside Block</option><option>Zone 4 · Acacia Road</option></select></label><label class="field"><span>Email address</span><input type="email" name="email" value="alex.demo@example.com" /><small>Optional for this simulated flow.</small></label></div></div><div class="form-card"><div class="form-card-heading"><div><span class="section-kicker">Request details</span><h2>What is the clearance for?</h2></div></div><div class="form-grid"><label class="field field-full"><span>Purpose <em>*</em></span><select name="purpose" required><option>Employment requirement</option><option>School enrollment</option><option>Local business requirement</option><option>Travel or other official need</option></select></label><label class="field field-full"><span>Additional note</span><textarea name="note" rows="3" placeholder="Add a short note for the reviewing staff...">Please prepare the document for pickup at the barangay hall.</textarea></label></div></div><div class="form-card checklist-card"><div class="form-card-heading"><div><span class="section-kicker">Before you submit</span><h2>Document checklist</h2></div><span class="check-count">3 items</span></div><label class="check-row"><input type="checkbox" checked /><span class="custom-check">${icon('check', 13)}</span><span><strong>One valid ID</strong><small>Fictional sample: resident ID or government ID</small></span></label><label class="check-row"><input type="checkbox" checked /><span class="custom-check">${icon('check', 13)}</span><span><strong>Proof of residency</strong><small>Any document showing your fictional address</small></span></label><label class="check-row"><input type="checkbox" checked /><span class="custom-check">${icon('check', 13)}</span><span><strong>Processing fee confirmation</strong><small>Shown here as a simulated checklist item only</small></span></label></div><div class="form-actions"><a class="button button-quiet" href="#/services" data-route="/services">Cancel</a><button class="button button-primary" type="submit">Submit request ${icon('send', 16)}</button></div></form></section>`);
}

function renderConfirmation() {
  const status = state.submitted ? 'Submitted' : state.requestStatus;
  return renderShell(`<section class="page narrow-page"><div class="confirmation-wrap"><div class="success-mark">${icon('check', 34)}</div>${eyebrow('Step 2 of 3')}<h1>Your request is in.</h1><p class="lede">Keep this reference number. You can use it to check the request status at any time.</p><div class="reference-card"><span>Request reference</span><strong>BSI-2026-0148</strong><button class="copy-button" data-action="copy-reference">${icon('file', 15)} Copy reference</button></div><div class="confirmation-grid"><div class="summary-card"><div class="summary-label">Request details</div><dl><div><dt>Service</dt><dd>Barangay Clearance</dd></div><div><dt>Purpose</dt><dd>Employment requirement</dd></div><div><dt>Applicant</dt><dd>Alex Dela Cruz</dd></div><div><dt>Submitted</dt><dd>June 15, 2026 · 9:42 AM</dd></div></dl></div><div class="next-card"><div class="summary-label">What happens next?</div><ol><li><span>1</span><p><strong>Staff review</strong><small>Your request is checked during office hours.</small></p></li><li><span>2</span><p><strong>Pickup notice</strong><small>We will mark the request ready when complete.</small></p></li><li><span>3</span><p><strong>Bring your reference</strong><small>Show BSI-2026-0148 at the front desk.</small></p></li></ol></div></div><div class="processing-note"><span>${icon('clock', 19)}</span><p><strong>Expected processing time: 2–3 working days</strong><small>Current simulated status: ${status}</small></p></div><div class="confirmation-actions">${primaryButton('Track this request', '/track-request')}<a class="text-link" href="#/" data-route="/">Return to resident home ${icon('arrow', 15)}</a></div></div></section>`);
}

function renderTracking() {
  const current = state.requestStatus;
  const steps = ['Submitted', 'Under Review', 'Ready for Pickup', 'Completed'];
  const currentIndex = Math.max(0, steps.indexOf(current));
  return renderShell(`<section class="page"><div class="page-heading"><div>${eyebrow('Step 3 of 3')}<h1>Track your request</h1><p class="lede">A clear view of where your document is in the process.</p></div><div class="track-search"><label for="reference-input">Reference number</label><div><input id="reference-input" value="BSI-2026-0148" /><button class="button button-primary" data-action="lookup">Look up ${icon('search', 15)}</button></div></div></div><div class="tracking-layout"><div class="tracking-main"><div class="tracking-card"><div class="tracking-card-heading"><div><span class="section-kicker">Barangay Clearance</span><h2>BSI-2026-0148</h2></div>${statusPill(current)}</div><div class="timeline">${steps.map((step, index) => `<div class="timeline-item ${index <= currentIndex ? 'done' : ''} ${index === currentIndex ? 'current' : ''}"><div class="timeline-marker">${index <= currentIndex ? icon('check', 14) : `<span>${index + 1}</span>`}</div><div><strong>${step}</strong><p>${timelineCopy(step, index, currentIndex)}</p></div></div>`).join('')}</div></div><div class="tracking-note"><span>${icon('info', 19)}</span><div><strong>This is a simulated request</strong><p>Status controls are available in the staff dashboard for demonstration. No real document has been filed.</p></div></div></div><aside class="request-summary"><div class="summary-label">Request summary</div><div class="summary-person"><span class="avatar large">AD</span><div><strong>Alex Dela Cruz</strong><small>Resident · Zone 3</small></div></div><dl><div><dt>Purpose</dt><dd>Employment requirement</dd></div><div><dt>Submitted</dt><dd>June 15, 2026</dd></div><div><dt>Expected by</dt><dd>June 18, 2026</dd></div></dl><a class="button button-outline full-width" href="#/announcements" data-route="/announcements">View service updates ${icon('arrow', 16)}</a></aside></div></section>`);
}

function timelineCopy(step, index, currentIndex) {
  if (index < currentIndex) return index === 0 ? 'Request received by the service desk.' : 'This step has been completed in the simulated flow.';
  if (index === currentIndex) return 'This is the current simulated status of your request.';
  return index === 3 ? 'You will receive a pickup confirmation.' : 'This step will update when staff completes the review.';
}

function renderAnnouncements() {
  return renderShell(`<section class="page"><div class="page-heading"><div>${eyebrow('Keep informed')}<h1>Announcements & community updates</h1><p class="lede">Public notices, events, and service information from Barangay San Isidro.</p></div><div class="filter-chip">${icon('bell', 16)} Updated today</div></div><div class="announcement-feature"><div><span class="hero-kicker">Service notice · June 15, 2026</span><h2>Barangay Hall service hours adjusted this Friday</h2><p>The front desk will close at 3:00 PM for a staff training session. Requests submitted through this prototype remain available for the walkthrough.</p><a class="button button-light" href="#/services" data-route="/services">Browse services ${icon('arrow', 16)}</a></div><div class="feature-stamp">15<br><small>JUN</small></div></div><div class="announcement-list">${announcements.slice(1).map(item => `<article class="announcement-card"><div class="announcement-card-top"><span class="announcement-icon ${item.tone}">${icon(item.category === 'Community event' ? 'calendar' : item.category === 'Health advisory' ? 'plus' : 'info', 19)}</span><div><span class="section-kicker">${item.category}</span><time>${item.date}</time></div></div><h2>${item.title}</h2><p>${item.text}</p><a class="text-link" href="#/" data-route="/">Read service context ${icon('arrow', 15)}</a></article>`).join('')}</div></section>`);
}

function renderEmergency() {
  return renderShell(`<section class="page"><div class="page-heading"><div>${eyebrow('Help when it matters')}<h1>Emergency contacts</h1><p class="lede">For immediate danger, call the national emergency line first. The numbers below are fictional placeholders for this prototype.</p></div><div class="emergency-callout"><span>${icon('phone', 17)}</span><div><strong>National emergency line</strong><b>911</b></div></div></div><div class="emergency-grid">${emergencyContacts.map(contact => `<article class="contact-card"><div class="contact-icon">${icon(contact.icon, 22)}</div><div><span class="section-kicker">${contact.label}</span><h2>${contact.number}</h2><p>${contact.detail}</p><a class="text-link" href="#/" data-route="/">Save for later ${icon('arrow', 14)}</a></div></article>`).join('')}</div><section class="safety-panel"><div class="safety-illustration">${icon('shield', 34)}</div><div><span class="section-kicker">Before you call</span><h2>Share your location and what happened.</h2><p>Stay calm, give a nearby landmark, and keep the line open until the responder confirms the next step.</p></div><a class="button button-outline" href="#/announcements" data-route="/announcements">View advisories ${icon('arrow', 16)}</a></section></section>`);
}

function renderStaff() {
  const filtered = state.staffFilter === 'All requests' ? staffRequests : staffRequests.filter(request => request.status === state.staffFilter);
  const selected = staffRequests.find(request => request.id === state.selectedRequest) || staffRequests[0];
  return renderShell(`<section class="page"><div class="page-heading"><div>${eyebrow('Staff workspace')}<h1>Good morning, Jamie.</h1><p class="lede">Review resident requests and keep the service desk moving.</p></div><div class="staff-switch"><span class="live-dot"></span><span>Demo staff mode</span><button aria-label="Staff settings">${icon('settings', 17)}</button></div></div><div class="metrics-grid"><div class="metric-card"><span class="metric-icon orange">${icon('file', 19)}</span><div><strong>18</strong><span>Open requests</span><small>+4 since yesterday</small></div></div><div class="metric-card"><span class="metric-icon blue">${icon('clock', 19)}</span><div><strong>7</strong><span>Due for review</span><small>Needs attention today</small></div></div><div class="metric-card"><span class="metric-icon green">${icon('check', 19)}</span><div><strong>42</strong><span>Completed this month</span><small>+12% from May</small></div></div><div class="metric-card"><span class="metric-icon gold">${icon('users', 19)}</span><div><strong>96%</strong><span>On-time rate</span><small>Across all services</small></div></div></div><div class="staff-layout"><section class="queue-card"><div class="queue-heading"><div><span class="section-kicker">Incoming work</span><h2>Request queue</h2></div><div class="queue-tools"><label class="search-field">${icon('search', 16)}<input placeholder="Search requests" aria-label="Search requests" /></label><select aria-label="Filter requests" data-action="filter-staff"><option>All requests</option><option>Submitted</option><option>Under Review</option><option>Ready for Pickup</option><option>Completed</option></select></div></div><div class="queue-table-wrap"><table class="queue-table"><thead><tr><th>Request</th><th>Resident</th><th>Submitted</th><th>Status</th><th></th></tr></thead><tbody>${filtered.map(request => `<tr class="${request.id === selected.id ? 'selected' : ''}" data-select-request="${request.id}"><td><strong>${request.id}</strong><small>${request.type}</small></td><td><span class="table-person"><span class="avatar small">${request.initials}</span>${request.name}</span></td><td>${request.submitted}</td><td>${statusPill(request.status)}</td><td>${icon('chevron', 17)}</td></tr>`).join('')}</tbody></table></div><div class="queue-footer"><span>Showing ${filtered.length} of 18 fictional requests</span><a href="#/" data-route="/">Export view ${icon('arrow', 14)}</a></div></section><aside class="staff-detail"><div class="detail-heading"><div><span class="section-kicker">Selected request</span><h2>${selected.id}</h2></div>${statusPill(selected.id === 'BSI-2026-0148' ? state.requestStatus : selected.status)}</div><div class="detail-person"><span class="avatar large">${selected.initials}</span><div><strong>${selected.name}</strong><small>${selected.type}</small></div></div><div class="detail-block"><span class="summary-label">Request details</span><dl><div><dt>Purpose</dt><dd>${selected.purpose}</dd></div><div><dt>Zone</dt><dd>${selected.id === 'BSI-2026-0148' ? 'Zone 3 · Sampaguita Street' : 'Zone 2 · Riverside Block'}</dd></div><div><dt>Submitted</dt><dd>${selected.submitted}</dd></div></dl></div><div class="detail-block"><span class="summary-label">Update status</span><p class="detail-helper">Choose a simulated status to demonstrate the staff control.</p><div class="status-actions"><button class="status-action ${state.requestStatus === 'Under Review' && selected.id === 'BSI-2026-0148' ? 'selected' : ''}" data-status="Under Review">${icon('search', 15)} Under review</button><button class="status-action ${state.requestStatus === 'Ready for Pickup' && selected.id === 'BSI-2026-0148' ? 'selected' : ''}" data-status="Ready for Pickup">${icon('check', 15)} Ready for pickup</button><button class="status-action ${state.requestStatus === 'Completed' && selected.id === 'BSI-2026-0148' ? 'selected' : ''}" data-status="Completed">${icon('star', 15)} Completed</button></div></div><div class="detail-actions"><button class="button button-primary full-width" data-action="staff-save">Save simulated update ${icon('check', 16)}</button><a class="button button-quiet full-width" href="#/track-request" data-route="/track-request">Open resident tracking ${icon('arrow', 16)}</a></div></aside></div></section>`);
}

function render() {
  const page = { home: renderHome, services: renderServices, request: renderRequest, confirmation: renderConfirmation, tracking: renderTracking, announcements: renderAnnouncements, emergency: renderEmergency, staff: renderStaff }[views[state.view]] || renderHome;
  app.innerHTML = page();
  bindEvents();
}

function bindEvents() {
  document.querySelectorAll('[data-route]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    navigate(link.dataset.route);
  }));
  const mobileMenuButton = document.querySelector('.mobile-menu-button');
  if (mobileMenuButton) mobileMenuButton.addEventListener('click', () => {
    document.querySelector('.sidebar')?.classList.toggle('mobile-open');
  });
  const form = document.querySelector('#clearance-form');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    state.submitted = true;
    state.requestStatus = 'Submitted';
    showToast('Request submitted — your reference is BSI-2026-0148.');
    navigate('/confirmation');
  });
  document.querySelectorAll('[data-action="copy-reference"]').forEach(button => button.addEventListener('click', () => {
    navigator.clipboard?.writeText('BSI-2026-0148');
    showToast('Reference number copied to your clipboard.');
  }));
  document.querySelectorAll('[data-action="lookup"]').forEach(button => button.addEventListener('click', () => showToast('Showing the simulated request BSI-2026-0148.')));
  document.querySelectorAll('[data-select-request]').forEach(row => row.addEventListener('click', () => {
    state.selectedRequest = row.dataset.selectRequest;
    render();
  }));
  const filter = document.querySelector('[data-action="filter-staff"]');
  if (filter) filter.addEventListener('change', event => {
    state.staffFilter = event.target.value;
    render();
  });
  document.querySelectorAll('[data-status]').forEach(button => button.addEventListener('click', () => {
    state.requestStatus = button.dataset.status;
    render();
  }));
  document.querySelectorAll('[data-action="staff-save"]').forEach(button => button.addEventListener('click', () => showToast(`Status saved as “${state.requestStatus}” for the simulated request.`)));
}

window.addEventListener('hashchange', () => {
  state.view = getViewFromHash();
  render();
});

// Render once so the preview opens on the resident home screen.
render();
