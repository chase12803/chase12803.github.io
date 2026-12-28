import { studioEntries } from '../data/studio.js';

const cardsEl = document.getElementById('studioCards');
const filtersEl = document.getElementById('studioFilters');
const backdrop = document.getElementById('backdrop');
const drawer = document.getElementById('drawer');
const drawerTag = document.getElementById('drawerTag');
const drawerBody = document.getElementById('drawerBody');
const closeBtn = document.getElementById('closeDrawerBtn');

let currentFilter = 'all';

function renderCards() {
  if (studioEntries.length === 0) {
    filtersEl.style.display = 'none';
    cardsEl.innerHTML = `
      <div class="studio-empty">
        <span class="studio-empty-tag">STUDIO / ARCHIVE</span>
        <p>Nothing published here yet.</p>
      </div>
    `;
    return;
  }

  filtersEl.style.display = '';
  const filtered = currentFilter === 'all'
    ? studioEntries
    : studioEntries.filter((e) => e.category === currentFilter);

  if (filtered.length === 0) {
    cardsEl.innerHTML = `
      <div class="studio-empty">
        <span class="studio-empty-tag">STUDIO / FILTER</span>
        <p>No entries in this category yet.</p>
      </div>
    `;
    return;
  }

  cardsEl.innerHTML = filtered.map((entry) => `
    <article class="studio-card" data-entry="${entry.id}" tabindex="0" role="button" aria-label="Read ${entry.title}">
      <div class="studio-card-art">${entry.artSvg}</div>
      <div class="studio-card-body">
        <div class="studio-card-meta">
          <span>${entry.date}</span>
        </div>
        <h3>${entry.title}</h3>
        <p>${entry.excerpt}</p>
      </div>
    </article>
  `).join('');

  cardsEl.querySelectorAll('[data-entry]').forEach((card) => {
    const open = () => openEntry(card.dataset.entry);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function openEntry(id) {
  const entry = studioEntries.find((e) => e.id === id);
  if (!entry) return;

  const paras = entry.body.map((p) => `<p>${p}</p>`).join('');
  drawerTag.textContent = entry.date;
  drawerBody.innerHTML = `
    <div style="border:2px solid #0A0A0C; margin-bottom:24px; overflow:hidden; height:180px;">${entry.artSvg}</div>
    <h2>${entry.title}</h2>
    ${paras}
  `;
  backdrop.classList.add('open');
  drawer.classList.add('open');
  drawer.scrollTop = 0;
}

function closeDrawer() {
  backdrop.classList.remove('open');
  drawer.classList.remove('open');
}

filtersEl.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    filtersEl.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderCards();
  });
});

backdrop.addEventListener('click', closeDrawer);
closeBtn.addEventListener('click', closeDrawer);
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDrawer();
});

renderCards();
