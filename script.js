/* ══════════════════════════════════════════════
   SPORTSPHERE — script.js
   All interactive behaviour
══════════════════════════════════════════════ */

/* ─── Navbar: scroll + hamburger ──────────────── */
const navbar   = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

// Active link highlight on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const y = window.scrollY + 80;
  sections.forEach(s => {
    const link = document.querySelector(`.nav-links a[href="#${s.id}"]`);
    if (!link) return;
    const active = y >= s.offsetTop && y < s.offsetTop + s.offsetHeight;
    link.style.color = active ? 'var(--accent)' : '';
  });
});

/* ─── Scroll-based fade-up observer ───────────── */
const fadeEls = document.querySelectorAll('.fade-up');
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const delay = e.target.dataset.delay || 0;
      setTimeout(() => e.target.classList.add('visible'), Number(delay));
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
fadeEls.forEach(el => obs.observe(el));

/* ─── Animated stat counters ──────────────────── */
function animateCounter(el) {
  const target = +el.dataset.target;
  const dur = 2000;
  const step = target / (dur / 16);
  let cur = 0;
  const t = setInterval(() => {
    cur = Math.min(cur + step, target);
    el.textContent = Math.floor(cur).toLocaleString();
    if (cur >= target) clearInterval(t);
  }, 16);
}

const statNums = document.querySelectorAll('.stat-num');
const statObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { animateCounter(e.target); statObs.unobserve(e.target); }
  });
}, { threshold: 0.5 });
statNums.forEach(n => statObs.observe(n));

/* ─── Skill button selection ─────────────────── */
function selectSkill(btn, level) {
  document.querySelectorAll('.skill-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('fskill').value = level;
}

/* ─── Registration form ──────────────────────── */
document.getElementById('registerForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name  = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const phone = document.getElementById('fphone').value.trim();
  const sport = document.getElementById('fsport').value;
  const skill = document.getElementById('fskill').value;

  if (!name || !email || !phone || !sport || !skill) {
    showToast('⚠️ Please fill all fields and choose a skill level.', 'warn');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('⚠️ Please enter a valid email address.', 'warn');
    return;
  }

  // Simulate success
  this.reset();
  document.querySelectorAll('.skill-btn').forEach(b => b.classList.remove('active'));
  showToast(`🎉 Welcome, ${name}! Registration successful.`);
  confettiPop();
});

/* ─── Contact form ───────────────────────────── */
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  showToast('📬 Message sent! We\'ll reply within 24 hours.');
  this.reset();
});

/* ─── Ticket type selection ──────────────────── */
function selectTicket(matchId, type, el) {
  ['gen','vip'].forEach(t => {
    const opt = document.getElementById(`${matchId}-${t}`);
    if (opt) opt.classList.remove('selected');
  });
  el.classList.add('selected');
}

/* ─── Ticket booking ─────────────────────────── */
function bookTicket(btn, matchName) {
  const card = btn.closest('.ticket-card');
  const selectedOpt = card.querySelector('.ticket-opt.selected');
  const type  = selectedOpt.querySelector('.ttype').textContent;
  const price = selectedOpt.querySelector('.tprice').textContent;

  btn.textContent = '✓ Booked!';
  btn.style.background = 'var(--green)';
  btn.disabled = true;

  showToast(`🎫 ${type} ticket booked for ${matchName} — ${price}`);
  setTimeout(() => {
    btn.textContent = 'Book Now';
    btn.style.background = '';
    btn.disabled = false;
  }, 5000);
}

/* ─── Tournament modal ───────────────────────── */
const tournamentData = {
  'National Badminton Open 2025': {
    sport: '🏸 Badminton', date: 'Apr 18 – Apr 22, 2025',
    location: 'Mumbai Sports Arena, Andheri', format: 'Single & Double Elimination',
    slots: '64 (28 filled)', prize: '₹5,00,000', status: '🔴 LIVE'
  },
  'Premier League T20 Championship': {
    sport: '🏏 Cricket', date: 'May 5 – May 20, 2025',
    location: 'DY Patil Stadium, Navi Mumbai', format: 'Round Robin + Knockouts',
    slots: '16 Teams (12 registered)', prize: '₹12,00,000', status: '🟡 UPCOMING'
  },
  'India Open Pickleball Invitational': {
    sport: '🏓 Pickleball', date: 'Jun 1 – Jun 3, 2025',
    location: 'NSCI Dome, Worli, Mumbai', format: 'Pool + Knockouts',
    slots: '128 (45 filled)', prize: '₹3,50,000', status: '🟡 UPCOMING'
  },
  'Urban Cup 5-Aside Football': {
    sport: '⚽ Football', date: 'Apr 10 – Apr 14, 2025',
    location: 'Andheri Sports Complex, Mumbai', format: 'Group + Knockouts',
    slots: '32 Teams — FULL', prize: '₹2,00,000', status: '🔴 LIVE'
  },
  'SphereCourt Tennis Masters': {
    sport: '🎾 Tennis', date: 'Jul 12 – Jul 18, 2025',
    location: 'Balewadi Sports Complex, Pune', format: 'Single Elimination Draw',
    slots: '32 (6 filled)', prize: '₹8,00,000', status: '🟡 UPCOMING'
  },
  'Aqua Sprint State Championships': {
    sport: '🏊 Swimming', date: 'Aug 3 – Aug 5, 2025',
    location: 'SAI Aquatics Center, Delhi', format: 'Heats + Finals',
    slots: '80 (18 filled)', prize: '₹4,00,000', status: '🟡 UPCOMING'
  }
};

function showModal(name) {
  const d = tournamentData[name];
  if (!d) return;
  document.getElementById('modalTitle').textContent = name;
  document.getElementById('modalBody').innerHTML = `
    <div class="modal-body-row"><i class="fa fa-futbol"></i><div><strong>Sport</strong><span>${d.sport}</span></div></div>
    <div class="modal-body-row"><i class="fa fa-calendar"></i><div><strong>Dates</strong><span>${d.date}</span></div></div>
    <div class="modal-body-row"><i class="fa fa-location-dot"></i><div><strong>Venue</strong><span>${d.location}</span></div></div>
    <div class="modal-body-row"><i class="fa fa-sitemap"></i><div><strong>Format</strong><span>${d.format}</span></div></div>
    <div class="modal-body-row"><i class="fa fa-users"></i><div><strong>Slots</strong><span>${d.slots}</span></div></div>
    <div class="modal-body-row"><i class="fa fa-trophy"></i><div><strong>Prize Pool</strong><span style="color:var(--gold);font-family:var(--font-display);font-size:1.2rem;letter-spacing:1px">${d.prize}</span></div></div>
    <div class="modal-body-row"><i class="fa fa-circle-dot"></i><div><strong>Status</strong><span>${d.status}</span></div></div>
    <div style="margin-top:24px;display:flex;gap:12px">
      <button class="btn btn-primary" style="flex:1;justify-content:center" onclick="closeModal();document.getElementById('register').scrollIntoView({behavior:'smooth'})">Register Now</button>
      <button class="btn btn-ghost" style="flex:1;justify-content:center" onclick="closeModal()">Close</button>
    </div>
  `;
  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}

/* ─── Live Scores ─────────────────────────────── */
const liveMatches = [
  {
    sport: 'Badminton', emoji: '🏸',
    teamA: { name: 'Sindhu R.', flag: '🇮🇳' },
    teamB: { name: 'Chen Y.', flag: '🇨🇳' },
    scoreA: 21, scoreB: 18, set: 'Set 2 of 3 • 11:04',
    live: true
  },
  {
    sport: 'Cricket T20', emoji: '🏏',
    teamA: { name: 'Mumbai Stars', flag: '🔵' },
    teamB: { name: 'Delhi Eagles', flag: '🔴' },
    scoreA: 143, scoreB: '8 wkts', set: 'Over 18.3 • Inning 1',
    live: true, cricket: true
  },
  {
    sport: 'Football', emoji: '⚽',
    teamA: { name: 'FC Rebels', flag: '⚡' },
    teamB: { name: 'Pune City', flag: '🌊' },
    scoreA: 2, scoreB: 1, set: "74' • 2nd Half",
    live: true
  },
  {
    sport: 'Tennis', emoji: '🎾',
    teamA: { name: 'R. Nadal Jr', flag: '🇪🇸' },
    teamB: { name: 'S. Arora', flag: '🇮🇳' },
    scoreA: 6, scoreB: 4, set: 'Set 1 — Finished',
    live: false
  },
  {
    sport: 'Pickleball', emoji: '🏓',
    teamA: { name: 'Team Smash', flag: '🔥' },
    teamB: { name: 'Net Ninjas', flag: '🥷' },
    scoreA: 9, scoreB: 11, set: 'Game 2 • In Progress',
    live: true
  },
  {
    sport: 'Basketball', emoji: '🏀',
    teamA: { name: 'Dunkers FC', flag: '🏙️' },
    teamB: { name: 'Hoops Gang', flag: '🌇' },
    scoreA: 67, scoreB: 71, set: "Q4 • 3:22 left",
    live: true
  }
];

function renderLive() {
  const grid = document.getElementById('liveGrid');
  grid.innerHTML = liveMatches.map((m, i) => `
    <div class="live-card" id="live-card-${i}">
      <div class="live-card-header">
        <span class="live-sport-label">${m.emoji} ${m.sport}</span>
        <span class="live-badge ${m.live ? '' : 'finished'}">${m.live ? '● LIVE' : '✓ DONE'}</span>
      </div>
      <div class="live-match">
        <div class="live-team">
          <div class="team-flag">${m.teamA.flag}</div>
          <div class="team-name">${m.teamA.name}</div>
        </div>
        <div class="live-score-box">
          <div class="live-score" id="score-${i}">${m.scoreA} – ${m.scoreB}</div>
          <div class="score-vs">VS</div>
        </div>
        <div class="live-team">
          <div class="team-flag">${m.teamB.flag}</div>
          <div class="team-name">${m.teamB.name}</div>
        </div>
      </div>
      <div class="live-info">${m.set}</div>
    </div>
  `).join('');
}

renderLive();

// Simulate score updates
const updateIntervals = [3000, 5000, 7000, 11000, 4000, 6000];
liveMatches.forEach((m, i) => {
  if (!m.live || m.cricket) return;
  setInterval(() => {
    const chance = Math.random();
    if (chance < 0.35) {
      // Team A scores
      m.scoreA += (m.sport === 'Tennis') ? 1 : (m.sport === 'Basketball') ? 2 : 1;
    } else if (chance < 0.7) {
      // Team B scores
      m.scoreB += (m.sport === 'Tennis') ? 1 : (m.sport === 'Basketball') ? 2 : 1;
    }
    const el = document.getElementById(`score-${i}`);
    if (el) {
      el.textContent = `${m.scoreA} – ${m.scoreB}`;
      el.style.color = 'var(--accent-2)';
      el.style.textShadow = '0 0 16px var(--accent-glow)';
      setTimeout(() => {
        el.style.color = '';
        el.style.textShadow = '';
      }, 800);
    }
  }, updateIntervals[i] || 5000);
});

// Ticker content
const tickerItems = [
  '🏸 Sindhu leads 21–18 in Set 2 · ',
  '🏏 Mumbai Stars batting at 143/8 in 18.3 overs · ',
  '⚽ FC Rebels 2–1 Pune City in 74th minute · ',
  '🎾 R. Nadal Jr wins Set 1 against S. Arora 6–4 · ',
  '🏓 Net Ninjas lead Team Smash 11–9 · ',
  '🏀 Hoops Gang lead Dunkers FC 71–67 with 3:22 left · ',
  '🏆 Registration open for SphereCourt Tennis Masters · ',
  '🎫 Only 4 teams left for Premier League T20 · '
];
document.getElementById('tickerContent').textContent = tickerItems.join('   ');

/* ─── Toast notification ─────────────────────── */
let toastTimer;
function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.style.borderColor = type === 'warn' ? 'var(--gold)' : 'var(--accent)';
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 4000);
}

/* ─── Confetti pop (CSS-only burst) ─────────────── */
function confettiPop() {
  const colors = ['#0099ff','#00e5ff','#00dd88','#ffcc44','#ff3355'];
  for (let i = 0; i < 32; i++) {
    const dot = document.createElement('div');
    const x = (Math.random() - 0.5) * window.innerWidth * 0.8;
    const y = -(Math.random() * 400 + 100);
    const c = colors[Math.floor(Math.random() * colors.length)];
    Object.assign(dot.style, {
      position: 'fixed',
      left: '50%', bottom: '40px',
      width: '8px', height: '8px',
      background: c,
      borderRadius: Math.random() > 0.5 ? '50%' : '2px',
      pointerEvents: 'none',
      zIndex: '9999',
      transition: `transform 1.4s cubic-bezier(0.25,0.46,0.45,0.94), opacity 1.4s ease`,
      opacity: '1',
      transform: 'translate(0, 0) rotate(0deg)'
    });
    document.body.appendChild(dot);
    requestAnimationFrame(() => {
      dot.style.transform = `translate(${x}px, ${y}px) rotate(${Math.random()*360}deg)`;
      dot.style.opacity = '0';
    });
    setTimeout(() => dot.remove(), 1500);
  }
}

/* ─── Smooth active nav on click ─────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ─── Keyboard ESC closes modal ─────────────── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});
