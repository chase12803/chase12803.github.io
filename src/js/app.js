import { profile, featuredProjects, archivedProjects } from '../data/projects.js';
import { getPlaneArt, initArtMotion } from './art.js';

const stage = document.getElementById('cubistStage');
const backdrop = document.getElementById('backdrop');
const drawer = document.getElementById('drawer');
const drawerTag = document.getElementById('drawerTag');
const drawerBody = document.getElementById('drawerBody');
const drawerLinks = document.getElementById('drawerLinks');
const closeBtn = document.getElementById('closeDrawerBtn');

function renderStage() {
  const projectPlanes = featuredProjects.map((p) => {
    const titleHtml = p.shortTitle.replace(/\n/g, '<br>');
    return `
      <button type="button" class="plane interactive ${p.planeClass}" data-project="${p.id}" aria-label="Inspect ${p.title}">
        ${getPlaneArt(p.artKey)}
        <div class="plane-top">
          <span>${p.kicker}</span>
        </div>
        <div class="plane-bottom">
          <h2>${titleHtml}</h2>
          <div class="sub">${p.shortDesc}</div>
        </div>
      </button>
    `;
  }).join('');

  stage.innerHTML = `
    <!-- Identity Plane -->
    <div class="plane p-identity">
      <div class="id-name">Chase<br>Carstensen</div>
      <div class="id-role">${profile.roleLine1}<br>${profile.roleLine2}</div>
    </div>

    <!-- Top Utility & Archive Bar -->
    <div class="plane p-links">
      <nav class="nav-links" aria-label="Primary links">
        <button type="button" id="openArchiveBtn">Archive (${archivedProjects.length})</button>
        <a href="${profile.resumePath}" target="_blank" rel="noopener">Resume</a>
        <a href="${profile.cvPath}" target="_blank" rel="noopener">CV</a>
        <a href="${profile.github}" target="_blank" rel="noopener">GitHub</a>
        <a href="mailto:${profile.email}">Email</a>
      </nav>
    </div>

    ${projectPlanes}

    <!-- Dedicated Writing Page Plane -->
    <a class="plane interactive p-studio" href="studio.html" aria-label="Open Writing page">
      ${getPlaneArt('studio')}
      <div class="plane-top">
        <span>Studio</span>
      </div>
      <div class="plane-bottom">
        <h2>Writing</h2>
        <div class="sub">Unfiltered thoughts, passion projects, and cool math.</div>
      </div>
    </a>

    <!-- About & CV Plane -->
    <button type="button" class="plane interactive p-about" id="openAboutBtn" aria-label="Open About and CV">
      ${getPlaneArt('about')}
      <div class="plane-top">
        <span>Index</span>
      </div>
      <div class="plane-bottom">
        <h2>About &amp; CV</h2>
        <div class="sub">${profile.location} &middot; ML Eng, Startups, Quant.</div>
      </div>
    </button>
  `;

  // Bind plane triggers
  stage.querySelectorAll('[data-project]').forEach((el) => {
    el.addEventListener('click', () => openProjectDrawer(el.dataset.project));
  });
  document.getElementById('openAboutBtn')?.addEventListener('click', openAboutDrawer);
  document.getElementById('openArchiveBtn')?.addEventListener('click', openArchiveDrawer);

  initArtMotion();
}

function showDrawer({ tag, bodyHtml, links = [] }) {
  drawerTag.textContent = tag;
  drawerBody.innerHTML = bodyHtml;
  drawerLinks.innerHTML = links.length
    ? links.map((l) => `<a href="${l.href}" target="_blank" rel="noopener">${l.label}</a>`).join('')
    : '';
  drawerLinks.style.display = links.length ? 'flex' : 'none';
  backdrop.classList.add('open');
  drawer.classList.add('open');
  drawer.scrollTop = 0;
}

function closeDrawer() {
  backdrop.classList.remove('open');
  drawer.classList.remove('open');
}

function openProjectDrawer(id) {
  const p = featuredProjects.find((item) => item.id === id);
  if (!p) return;

  const paras = p.paragraphs.map((text) => `<p>${text}</p>`).join('');
  const tags = p.tags.map((t) => `<span class="drawer-pill">${t}</span>`).join('');

  showDrawer({
    tag: p.tag,
    bodyHtml: `
      <h2>${p.title}</h2>
      <div class="drawer-metric">${p.metric}</div>
      ${paras}
      <div class="drawer-tags">${tags}</div>
    `,
    links: p.links
  });
}

function openAboutDrawer() {
  const a = profile.about;
  const paras = a.paragraphs.map((text) => `<p>${text}</p>`).join('');
  const tags = a.tags.map((t) => `<span class="drawer-pill">${t}</span>`).join('');

  showDrawer({
    tag: a.tag,
    bodyHtml: `
      <h2>${a.title}</h2>
      <div class="drawer-metric">${a.metric}</div>
      ${paras}
      <div class="drawer-tags">${tags}</div>
    `,
    links: a.links
  });
}

function openArchiveDrawer() {
  const items = archivedProjects.map((item) => {
    const linkHtml = item.links
      .map((l) => `<a href="${l.href}" target="_blank" rel="noopener">${l.label}</a>`)
      .join(' ');
    return `
      <article class="archive-item">
        <div class="archive-meta">
          <span>${item.year}</span>
          <span>${item.context}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        ${linkHtml}
      </article>
    `;
  }).join('');

  showDrawer({
    tag: 'ARCHIVE / EARLIER & ROTATED WORK',
    bodyHtml: `
      <h2>Project Archive</h2>
      <p>Earlier research and engineering projects rotated off the main index.</p>
      <div class="archive-list">${items}</div>
    `,
    links: [
      { label: 'Resume (PDF) ↗', href: profile.resumePath },
      { label: 'Full CV (PDF) ↗', href: profile.cvPath },
      { label: 'GitHub ↗', href: profile.github }
    ]
  });
}

backdrop.addEventListener('click', closeDrawer);
closeBtn.addEventListener('click', closeDrawer);
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDrawer();
});

renderStage();
