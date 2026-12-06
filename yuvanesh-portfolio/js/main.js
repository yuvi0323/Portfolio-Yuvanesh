'use strict';

const projectUrl = id => 'project.html?id=' + encodeURIComponent(id);
const assetUrl = name => 'assets/' + name + '.webp';
const projectNumber = index => String(index + 1).padStart(2, '0');

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, letter => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[letter]);
}

function setupTheme() {
  const root = document.documentElement;
  const button = document.querySelector('.theme');
  let savedTheme;
  try { savedTheme = localStorage.getItem('portfolio-theme'); } catch { /* Storage can be blocked. */ }

  function applyTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    button.setAttribute('aria-pressed', String(dark));
    button.firstElementChild.textContent = dark ? '☀' : '☾';
  }

  applyTheme(savedTheme === 'dark');
  button.hidden = false;
  button.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    applyTheme(dark);
    try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch { /* Theme still works in this tab. */ }
  });
}

function setupMenu() {
  const button = document.querySelector('.menu-toggle');
  if (!button) return;
  const nav = document.querySelector('#site-nav');
  const mobile = matchMedia('(max-width: 59.99rem)');

  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    nav.hidden = mobile.matches && !open;
  }

  function sync() {
    button.hidden = !mobile.matches;
    setOpen(false);
  }

  sync();
  mobile.addEventListener('change', sync);
  button.addEventListener('click', () => setOpen(nav.hidden));
  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || !mobile.matches) return;
    setOpen(false);
    const section = link.hash ? document.querySelector(link.hash) : null;
    if (section) {
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    } else {
      button.focus();
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.matches && !nav.hidden) {
      setOpen(false);
      button.focus();
    }
  });
}

function renderProjects() {
  const grid = document.querySelector('#project-grid');
  if (!grid) return;
  const filters = document.querySelector('#filters');
  const count = document.querySelector('#project-count');
  const groups = ['All projects', ...new Set(projects.map(project => project.filter))];

  filters.innerHTML = groups.map(group =>
    '<button type="button" aria-pressed="false">' + escapeHtml(group) + '</button>'
  ).join('');

  grid.innerHTML = projects.map((project, index) => {
    const [file, alt] = project.images[0];
    return `<article class="card" data-category="${escapeHtml(project.filter)}">
      <a href="${projectUrl(project.id)}">
        <div class="card-media"><img src="${assetUrl(file)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async"></div>
        <div class="card-text"><span class="card-index">${projectNumber(index)} / ${escapeHtml(project.category.toUpperCase())}</span><h3>${escapeHtml(project.name)}</h3></div>
      </a>
    </article>`;
  }).join('');

  function select(button) {
    const group = button.textContent;
    for (const option of filters.children) option.setAttribute('aria-pressed', String(option === button));
    let visibleCount = 0;
    for (const card of grid.children) {
      card.hidden = group !== groups[0] && card.dataset.category !== group;
      if (!card.hidden) visibleCount++;
    }
    count.textContent = `${visibleCount} project${visibleCount === 1 ? '' : 's'} shown`;
  }

  select(filters.firstElementChild);
  filters.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button) select(button);
  });
}

function figureMarkup([file, alt], index, caption, eager = false) {
  const url = assetUrl(file);
  return `<figure${eager ? ' class="case-hero"' : ''}>
    <a href="${url}"><img src="${url}" alt="${escapeHtml(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}></a>
    <figcaption>Figure ${index + 1}. ${escapeHtml(caption)}</figcaption>
  </figure>`;
}

function renderCaseStudy() {
  const article = document.querySelector('#case-study');
  if (!article) return;
  const id = new URLSearchParams(location.search).get('id');
  const index = projects.findIndex(project => project.id === id);
  if (index < 0) {
    article.innerHTML = '<h1>Project unavailable</h1><p class="case-summary">Choose a case study from the project grid.</p><a class="button secondary" href="index.html#projects">All projects</a>';
    return;
  }

  const project = projects[index];
  const previous = projects[index - 1];
  const next = projects[index + 1];
  const title = project.name + ' | Yuvanesh Naveen KS';
  document.title = title;
  document.querySelector('meta[name="description"]').content = project.summary;
  document.querySelector('meta[property="og:title"]').content = title;

  const details = [
    ['Environment', project.organization + ' · ' + project.dates],
    ['Type', project.type],
    ...(project.supervisor ? [['Supervisor', project.supervisor]] : []),
    ['Role', project.role]
  ];
  const sections = [
    ['About the product', project.product],
    ['How it’s built', project.build],
    ['How the design changed', project.change],
    ['Who uses it', project.users],
    ['What I’d do differently', project.next]
  ];

  article.innerHTML = `
    <p class="eyebrow"><span class="line"></span> PROJECT ${projectNumber(index)} · ${escapeHtml(project.category.toUpperCase())}</p>
    <h1>${escapeHtml(project.name)}</h1>
    <p class="case-summary">${escapeHtml(project.summary)}</p>
    <div data-gallery="project">
      <div class="case-layout">
        ${figureMarkup(project.images[0], 0, project.name, true)}
        <dl class="case-meta">${details.map(([label, value]) =>
          `<div><dt>${label}</dt><dd>${escapeHtml(value)}</dd></div>`
        ).join('')}</dl>
      </div>
      ${project.images.length > 1 ? `<div class="figures three">${project.images.slice(1).map((item, offset) =>
        figureMarkup(item, offset + 1, item[1])
      ).join('')}</div>` : ''}
    </div>
    <div class="case-text">${sections.map(([label, value]) =>
      `<section><h2>${label}</h2><p>${escapeHtml(value)}</p></section>`
    ).join('')}</div>
    <section class="case-tools"><h2>Made with</h2><ul class="chips">${project.tools.map(tool =>
      `<li>${escapeHtml(tool)}</li>`
    ).join('')}</ul></section>
    ${project.bom ? `<section class="case-bom"><h2>Bill of materials</h2>
      <table aria-label="Inert gas temperature probe bill of materials"><thead><tr><th scope="col">Item</th><th scope="col">Part</th><th scope="col">Qty</th></tr></thead><tbody>
      ${project.bom.map(([part, quantity], offset) =>
        `<tr><th scope="row">${offset + 1}</th><td>${escapeHtml(part)}</td><td>${quantity}</td></tr>`
      ).join('')}</tbody></table></section>` : ''}
    ${project.source ? `<section class="case-tools"><h2>Research reference</h2><p><a href="${escapeHtml(project.source[1])}" target="_blank" rel="noopener">${escapeHtml(project.source[0])}</a></p></section>` : ''}
    <nav class="case-links" aria-label="Project navigation">
      <a href="${previous ? projectUrl(previous.id) : 'index.html#projects'}">${previous ? 'Previous · ' + escapeHtml(previous.name) : 'All projects'}</a>
      ${next ? `<a href="${projectUrl(next.id)}">Next · ${escapeHtml(next.name)}</a>` : ''}
    </nav>`;
}

function setupLightbox() {
  const dialog = document.querySelector('#lightbox');
  if (!dialog || !dialog.showModal) return;
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  const previous = dialog.querySelector('[data-lightbox="previous"]');
  const next = dialog.querySelector('[data-lightbox="next"]');
  const close = dialog.querySelector('[data-lightbox="close"]');
  let links = [];
  let index = 0;
  let trigger;

  function show(offset) {
    index = (index + offset + links.length) % links.length;
    const link = links[index];
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    caption.textContent = link.closest('figure').querySelector('figcaption').textContent;
  }

  for (const gallery of document.querySelectorAll('[data-gallery]')) {
    for (const link of gallery.querySelectorAll('figure > a')) {
      const label = link.closest('figure').querySelector('figcaption').textContent;
      link.setAttribute('aria-label', 'Enlarge ' + label);
    }
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('[data-gallery] figure > a');
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    trigger = link;
    links = [...link.closest('[data-gallery]').querySelectorAll('figure > a')];
    index = links.indexOf(link);
    previous.disabled = next.disabled = links.length < 2;
    show(0);
    dialog.showModal();
  });

  previous.addEventListener('click', () => show(-1));
  next.addEventListener('click', () => show(1));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    }
  });
  dialog.addEventListener('keydown', event => {
    if (links.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    show(event.key === 'ArrowLeft' ? -1 : 1);
  });
  dialog.addEventListener('close', () => {
    image.removeAttribute('src');
    trigger?.focus({ preventScroll: true });
  });
}

function setupContact() {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get('name').trim();
    const email = data.get('email').trim();
    const message = data.get('message').trim();
    const body = `${message}\r\n\r\n${name}\r\n${email}`;
    location.href = form.getAttribute('action') + '?subject=' +
      encodeURIComponent('Portfolio enquiry from ' + name.replace(/[\r\n]/g, ' ')) +
      '&body=' + encodeURIComponent(body);
  });
}

function setupReveal() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('reveal');
      observer.unobserve(entry.target);
    }
  }, { threshold: .12 });
  for (const section of document.querySelectorAll('main > .section > .wrap:first-child')) observer.observe(section);
}

setupTheme();
setupMenu();
renderProjects();
renderCaseStudy();
setupLightbox();
setupContact();
setupReveal();
document.querySelector('#year').textContent = new Date().getFullYear();
