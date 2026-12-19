'use strict';
const root = document.documentElement;
const toggle = document.querySelector('#theme-toggle');
function syncTheme() {
  const dark = root.dataset.theme === 'dark';
  toggle.textContent = dark ? '☀' : '☾';
  toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}
syncTheme();
toggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('blog-theme', root.dataset.theme); } catch (_) {}
  syncTheme();
});
const query = document.querySelector('#query');
if (query) {
  const results = document.querySelector('#search-results');
  const status = document.querySelector('#search-status');
  fetch(new URL('../search.json', location.href)).then(r => {
    if (!r.ok) throw new Error('Search index unavailable');
    return r.json();
  }).then(posts => {
    function render() {
      const term = query.value.trim().toLowerCase();
      const matches = posts.filter(p => [p.title, p.description, p.body, ...(p.tags || [])].join(' ').toLowerCase().includes(term));
      results.replaceChildren();
      status.textContent = !posts.length ? 'No posts yet.' : matches.length + ' result(s)';
      for (const p of matches) {
        const article = document.createElement('article'); article.className = 'post';
        const heading = document.createElement('h2');
        const link = document.createElement('a'); link.href = p.url; link.textContent = p.title;
        heading.append(link);
        const desc = document.createElement('p'); desc.textContent = p.description;
        article.append(heading, desc); results.append(article);
      }
    }
    query.addEventListener('input', render); render();
  }).catch(() => { status.textContent = 'Search is currently unavailable.'; });
}
