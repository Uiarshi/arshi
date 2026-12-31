/* Arshi — repositories: live from the GitHub API, with a hand-kept fallback. */
(() => {
  const grid = document.getElementById('repo-grid');
  const note = document.getElementById('repo-note');
  if (!grid) return;

  const LANG = {
    TypeScript: '#3178c6', JavaScript: '#f1e05a', 'C++': '#f34b7d', C: '#8a8a85',
    HTML: '#e34c26', CSS: '#563d7c', Python: '#3572a5', Shell: '#89e051', Go: '#00add8',
    Rust: '#dea584', Svelte: '#ff3e00', Vue: '#41b883', 'Jupyter Notebook': '#da5b0b',
  };

  const FALLBACK = [
    { name: 'arshi', html_url: 'https://github.com/Uiarshi/arshi', description: 'Personal website of Arshi — a monochrome single-page portfolio with magic mode.', language: 'HTML', pushed_at: '2026-12-31T00:00:00Z', fork: false, stargazers_count: 0 },
    { name: 'arshiartwork', html_url: 'https://github.com/Uiarshi/arshiartwork', description: 'Animated visual assets for my GitHub profile — magic-mode banner, typewriter strip, project cards and footer.', language: 'Python', pushed_at: '2026-12-31T00:00:00Z', fork: false, stargazers_count: 0 },
    { name: 'dl_site_front', html_url: 'https://github.com/Uiarshi/dl_site_front', description: 'FixDL — static front end for a software download portal (HTML, Tailwind CSS, jQuery).', language: 'CSS', pushed_at: '2024-07-03T00:00:00Z', fork: false, stargazers_count: 0 },
    { name: 'Salam', html_url: 'https://github.com/Uiarshi/Salam', description: 'Salam Programming Language — general-purpose and systems language with a built-in DSL.', language: 'Salam', pushed_at: '2026-12-23T00:00:00Z', fork: true, stargazers_count: 0 },
    { name: 'Sialk', html_url: 'https://github.com/Uiarshi/Sialk', description: 'Sialk Language — a programming language for Persian and Arabic speakers.', language: 'C++', pushed_at: '2025-02-27T00:00:00Z', fork: true, stargazers_count: 0 },
    { name: 'Tel-Task-Bot', html_url: 'https://github.com/Uiarshi/Tel-Task-Bot', description: 'Telegram task bot — fork of tikrack/Tel-Task-Bot, used in the Dastto project.', language: 'Python', pushed_at: '2025-04-04T00:00:00Z', fork: true, stargazers_count: 0 },
  ];

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));

  const ago = (iso) => {
    const sec = (Date.now() - new Date(iso).getTime()) / 1000;
    if (sec < 3600) return 'just now';
    if (sec < 86400) return Math.round(sec / 3600) + 'h ago';
    if (sec < 86400 * 30) return Math.round(sec / 86400) + 'd ago';
    if (sec < 86400 * 365) return Math.round(sec / 2592000) + 'mo ago';
    return Math.round(sec / 31536000) + 'y ago';
  };

  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
        }
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' })
    : null;

  function render(list) {
    grid.innerHTML = '';
    list.forEach((r, i) => {
      const a = document.createElement('a');
      a.className = 'repo';
      a.href = r.html_url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.setAttribute('data-reveal', '');
      a.style.setProperty('--d', (i * 55) + 'ms');
      const color = LANG[r.language] || '#f1eee7';
      const stars = r.stargazers_count > 0 ? `<span class="repo__star">★ ${r.stargazers_count}</span>` : '';
      a.innerHTML =
        `<span class="repo__name"><span>${esc(r.name)}</span>${r.fork ? '<span class="repo__fork">fork</span>' : ''}</span>` +
        `<span class="repo__desc">${esc(r.description || 'No description yet.')}</span>` +
        `<span class="repo__meta">` +
          (r.language ? `<span class="repo__lang"><i class="repo__dot" style="background:${color}"></i>${esc(r.language)}</span>` : '') +
          stars +
          `<span>${ago(r.pushed_at)}</span>` +
        `</span>`;
      grid.appendChild(a);
      if (io) io.observe(a); else a.classList.add('is-in');
    });
    if (note) note.textContent = `${list.length} public repositories · live from github.com/Uiarshi`;
  }

  async function load() {
    try {
      const res = await fetch('https://api.github.com/users/Uiarshi/repos?per_page=100&sort=pushed', {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) throw new Error('http ' + res.status);
      const all = await res.json();
      const list = all
        .filter((r) => r.name !== 'Uiarshi' && r.name !== '.github' && !r.archived)
        .sort((a, b) => (Number(a.fork) - Number(b.fork)) || (new Date(b.pushed_at) - new Date(a.pushed_at)));
      if (!list.length) throw new Error('empty');
      render(list);
    } catch (e) {
      render(FALLBACK);
      if (note) note.textContent = `${FALLBACK.length} public repositories · listed by hand`;
    }
  }

  load();
})();
