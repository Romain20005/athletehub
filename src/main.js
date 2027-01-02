import './style.css'

import { initializeSeedData } from './data/seed-data.js'
import { getAllRunningSessions } from './data/running-repository.js'
import { calculateDashboardStatistics } from './domain/analytics/dashboard-statistics.js'
import { renderRunningPage } from './ui/running-page.js'

// Initialize demo data on the first application launch.
const now = new Date()

const today = [
  now.getFullYear(),
  String(now.getMonth() + 1).padStart(2, '0'),
  String(now.getDate()).padStart(2, '0')
].join('-')

initializeSeedData(today)

const app = document.querySelector('#app')

app.innerHTML = `
  <div class="app-layout">
    <aside class="sidebar">
      <a class="brand" href="#">
        <span class="brand-icon">A</span>
        <span>AthleteHub</span>
      </a>

      <p class="nav-label">MENU</p>

      <nav class="navigation">
        <a class="nav-link active" href="#dashboard">Dashboard</a>
        <a class="nav-link" href="#running">Running</a>
        <a class="nav-link" href="#strength">Strength Training</a>
        <a class="nav-link" href="#records">Personal Records</a>
      </nav>

      <div class="sidebar-bottom">
        <span class="status-dot"></span>
        Training mode active
      </div>
    </aside>

    <main class="main-content">
      <header class="topbar">
        <div>
          <p class="eyebrow">YOUR PERFORMANCE SPACE</p>
          <h1>Dashboard</h1>
        </div>

        <div class="profile">
          <span class="profile-avatar">A</span>
          <span>Athlete</span>
        </div>
      </header>

      
<section id="running-page-container" hidden></section>

<section class="welcome" id="dashboard-welcome">
  <div>
    <p class="eyebrow">ATHLETE OVERVIEW</p>
    <h2>Welcome back, athlete.</h2>
    <p>Your training journey starts here.</p>
  </div>
  <div class="welcome-symbol">✦</div>
</section>

<section class="section-heading" id="dashboard-heading">
  <div>
    <p class="eyebrow">YOUR PROGRESS</p>
    <h2>Performance overview</h2>
  </div>
</section>

<section class="stats-grid" id="dashboard-stats">

  <article class="stat-card">
    <span class="stat-label">Running sessions</span>
    <strong id="running-session-count">0</strong>
    <span class="stat-description">Total sessions</span>
  </article>

  <article class="stat-card">
    <span class="stat-label">Distance</span>
    <strong id="running-total-distance">0.00 <small>km</small></strong>
    <span class="stat-description">Total distance</span>
  </article>

  <article class="stat-card">
    <span class="stat-label">Strength sessions</span>
    <strong>0</strong>
    <span class="stat-description">Total sessions</span>
  </article>

  <article class="stat-card">
    <span class="stat-label">Training volume</span>
    <strong>0.00 <small>kg</small></strong>
    <span class="stat-description">Total volume</span>
  </article>

</section>

<section class="dashboard-grid" id="dashboard-activities">

  <article class="panel">
    <div class="panel-heading">
      <div>
        <p class="eyebrow">ACTIVITY</p>
        <h2>Training progress</h2>
      </div>
      <span class="panel-tag">Overview</span>
    </div>

    <div class="chart-placeholder">
      <span>Training analytics will appear here.</span>
    </div>
  </article>

  <article class="panel">
    <div class="panel-heading">
      <div>
        <p class="eyebrow">LATEST</p>
        <h2>Recent activities</h2>
      </div>
    </div>

    <div id="recent-activities" class="empty-state">
      <span class="empty-icon">✦</span>
      <p>No activities yet.</p>
      <span>Your training sessions will appear here.</span>
    </div>
  </article>

</section>

    </main>
  </div>
`

// Navigation: update the active menu item.

const navigationLinks = document.querySelectorAll('.nav-link');

const dashboardElements = [
  document.querySelector('#dashboard-welcome'),
  document.querySelector('#dashboard-heading'),
  document.querySelector('#dashboard-stats'),
  document.querySelector('#dashboard-activities')
];

const runningContainer = document.querySelector('#running-page-container');
const pageTitle = document.querySelector('.topbar h1');

function showPage(page) {
  navigationLinks.forEach((link) => {
    link.classList.toggle(
      'active',
      link.getAttribute('href') === `#${page}`
    );
  });

  if (page === 'running') {
    dashboardElements.forEach((element) => {
      element.hidden = true;
    });

    runningContainer.hidden = false;
    pageTitle.textContent = 'Running';

    renderRunningPage(runningContainer);
    return;
  }

  if (page === 'dashboard') {
    runningContainer.hidden = true;

    dashboardElements.forEach((element) => {
      element.hidden = false;
    });

    pageTitle.textContent = 'Dashboard';
    return;
  }
}

// Handle navigation clicks.
navigationLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();

    const page = link.getAttribute('href').replace('#', '');

    if (page === 'dashboard' || page === 'running') {
      window.location.hash = page;
      showPage(page);
    }
  });
});

// Handle browser back/forward navigation.
window.addEventListener('hashchange', () => {
  const page = window.location.hash.replace('#', '') || 'dashboard';

  if (page === 'dashboard' || page === 'running') {
    showPage(page);
  }
});

// Open the correct page on initial load.
const initialPage = window.location.hash.replace('#', '');

showPage(
  initialPage === 'running' ? 'running' : 'dashboard'
);


function formatDistance(distanceHundredths) {
  return (Number(distanceHundredths) / 100).toFixed(2);
}

function formatDuration(durationTenths) {
  return (Number(durationTenths) / 10).toFixed(1);
}

function renderDashboard() {
  const sessions = getAllRunningSessions();

  const statistics = calculateDashboardStatistics(sessions);

  // Update running statistics.
  document.querySelector('#running-session-count').textContent =
    statistics.runningSessionCount;

  document.querySelector('#running-total-distance').innerHTML =
    `${formatDistance(statistics.totalDistanceHundredths)} <small>km</small>`;

  // Render recent running activities.
  const recentActivities = document.querySelector('#recent-activities');

  recentActivities.replaceChildren();

  if (statistics.recentSessions.length === 0) {
    recentActivities.classList.add('empty-state');

    const message = document.createElement('p');
    message.textContent = 'No activities yet.';

    const description = document.createElement('span');
    description.textContent = 'Your training sessions will appear here.';

    recentActivities.append(message, description);
    return;
  }

  recentActivities.classList.remove('empty-state');

  statistics.recentSessions.forEach((session) => {
    const activity = document.createElement('div');
    activity.classList.add('recent-activity');

    const details = document.createElement('div');

    const date = document.createElement('strong');
    date.textContent = session.date;

    const distance = document.createElement('p');
    distance.textContent =
      `${formatDistance(session.distanceHundredths)} km`;

    const duration = document.createElement('span');
    duration.textContent =
      `${formatDuration(session.durationTenths)} minutes`;

    details.append(date, distance, duration);
    activity.append(details);

    recentActivities.append(activity);
  });
}

renderDashboard();
