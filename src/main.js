
import './style.css'
import { initializeSeedData } from './data/seed-data.js'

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

      <section class="welcome">
        <div>
          <p class="eyebrow">ATHLETE OVERVIEW</p>
          <h2>Welcome back, athlete.</h2>
          <p>Your training journey starts here.</p>
        </div>
        <div class="welcome-symbol">✦</div>
      </section>

      <section class="section-heading">
        <div>
          <p class="eyebrow">YOUR PROGRESS</p>
          <h2>Performance overview</h2>
        </div>
      </section>

      <section class="stats-grid">
        <article class="stat-card">
          <span class="stat-label">Running sessions</span>
          <strong>0</strong>
          <span class="stat-description">Total sessions</span>
        </article>

        <article class="stat-card">
          <span class="stat-label">Distance</span>
          <strong>0.00 <small>km</small></strong>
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

      <section class="dashboard-grid">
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
          <div class="empty-state">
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
const navigationLinks = document.querySelectorAll('.nav-link')

navigationLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navigationLinks.forEach((item) => {
      item.classList.remove('active')
    })

    link.classList.add('active')
  })
})
