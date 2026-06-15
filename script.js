const tabs = document.querySelectorAll('.tab');
const pages = document.querySelectorAll('.paper-page');
const shell = document.getElementById('newspaperShell');
const ageGate = document.getElementById('ageGate');
const enterSite = document.getElementById('enterSite');

function showPage(pageId) {
  const current = document.querySelector('.paper-page.active');
  const next = document.getElementById(pageId);
  if (!next || current === next) return;

  tabs.forEach(tab => tab.classList.toggle('active', tab.dataset.page === pageId));
  if (current) {
    current.classList.remove('active');
    current.classList.add('turn-out');
    setTimeout(() => current.classList.remove('turn-out'), 380);
  }
  next.classList.add('active');
  shell.scrollIntoView({ behavior: 'smooth', block: 'start' });
  history.replaceState(null, '', `#${pageId}`);
}

tabs.forEach(tab => tab.addEventListener('click', () => showPage(tab.dataset.page)));
document.querySelectorAll('[data-jump]').forEach(link => link.addEventListener('click', e => {
  e.preventDefault();
  showPage(link.dataset.jump);
}));

enterSite?.addEventListener('click', () => {
  localStorage.setItem('brr-age-ok', 'yes');
  ageGate.classList.add('hidden');
});
if (localStorage.getItem('brr-age-ok') === 'yes') ageGate?.classList.add('hidden');

const seedEpisodes = [
  { title: 'From Consumer to Cultivator', guest: 'Bud Rich Radio', topic: 'Mindset', url: '#' },
  { title: 'No Mids, No Myths', guest: 'Panel Desk', topic: 'Cannabis literacy', url: '#' },
  { title: 'The Plant Gives Back', guest: 'Grow Room', topic: 'Grower economics', url: '#' }
];
const episodeForm = document.getElementById('episodeForm');
const episodeList = document.getElementById('episodeList');
function getEpisodes() {
  return JSON.parse(localStorage.getItem('brr-episodes') || JSON.stringify(seedEpisodes));
}
function saveEpisodes(episodes) { localStorage.setItem('brr-episodes', JSON.stringify(episodes)); }
function renderEpisodes() {
  if (!episodeList) return;
  const episodes = getEpisodes();
  episodeList.innerHTML = episodes.map((ep, index) => `
    <div class="episode-item">
      <div>
        <strong>${escapeHtml(ep.title)}</strong><br />
        <span>${escapeHtml(ep.guest || 'Open Desk')} • ${escapeHtml(ep.topic || 'General')}</span>
      </div>
      <a href="${escapeAttr(ep.url || '#')}" target="_blank" rel="noopener">Open</a>
    </div>
  `).join('');
}
episodeForm?.addEventListener('submit', event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(episodeForm).entries());
  const episodes = getEpisodes();
  episodes.unshift(data);
  saveEpisodes(episodes);
  episodeForm.reset();
  renderEpisodes();
});
renderEpisodes();

const clipLog = document.getElementById('clipLog');
const saveClipLog = document.getElementById('saveClipLog');
if (clipLog) clipLog.value = localStorage.getItem('brr-clip-log') || '';
saveClipLog?.addEventListener('click', () => {
  localStorage.setItem('brr-clip-log', clipLog.value);
  saveClipLog.textContent = 'Saved';
  setTimeout(() => saveClipLog.textContent = 'Save Notes Locally', 1200);
});

function escapeHtml(value = '') {
  return String(value).replace(/[&<>'"]/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', "'":'&#039;', '"':'&quot;' }[char]));
}
function escapeAttr(value = '') { return escapeHtml(value).replace(/`/g, '&#096;'); }

const initial = location.hash.replace('#', '');
if (initial && document.getElementById(initial)) showPage(initial);
