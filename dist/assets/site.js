const motifSeed = window.location.pathname.replace(/\/+$/, '') || '/home';
let motifHash = 0;
for (const character of motifSeed) motifHash = ((motifHash * 31) + character.charCodeAt(0)) >>> 0;
document.body.classList.add(`motif-${(motifHash % 6) + 1}`);
document.body.style.setProperty('--motif-rotate', `${(motifHash % 19) - 9}deg`);
document.body.style.setProperty('--motif-shift-x', `${((motifHash >>> 5) % 35) - 17}px`);
document.body.style.setProperty('--motif-shift-y', `${((motifHash >>> 10) % 21) - 10}px`);
document.body.style.setProperty('--motif-scale-x', motifHash % 2 ? '-1' : '1');

if (!document.querySelector('link[rel~="icon"]')) {
  const favicon = document.createElement('link');
  favicon.rel = 'icon';
  favicon.type = 'image/png';
  favicon.href = 'assets/dll-logo-white.png';
  document.head.append(favicon);

  const touchIcon = document.createElement('link');
  touchIcon.rel = 'apple-touch-icon';
  touchIcon.href = 'assets/dll-logo-white.png';
  document.head.append(touchIcon);
}

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('is-open', !open);
  });
}

const currentPage = document.body.dataset.page;
document.querySelectorAll('[data-nav]').forEach((link) => {
  if (link.dataset.nav === currentPage) link.setAttribute('aria-current', 'page');
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reducedMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
}

const filterButtons = document.querySelectorAll('[data-filter]');
const projectGroups = document.querySelectorAll('[data-project-group]');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    projectGroups.forEach((group) => {
      group.hidden = filter !== 'all' && group.dataset.projectGroup !== filter;
    });
  });
});

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// Present the latest navigation language without altering the underlying page copy.
document.querySelectorAll('a[href$="get-involved.html"]').forEach((link) => {
  if (link.textContent.trim() === 'Get Involved') link.textContent = 'Contact';
});

document.querySelectorAll('a').forEach((link) => {
  link.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) node.textContent = node.textContent.replace(/\s*→\s*$/, '');
  });
});

const heroVideo = document.querySelector('.hero-media');
const videoControl = document.querySelector('.video-control');
if (heroVideo && videoControl) {
  const controlIcon = videoControl.querySelector('span:first-child');
  const controlLabel = videoControl.querySelector('span:last-child');
  const syncVideoControl = () => {
    const paused = heroVideo.paused;
    videoControl.setAttribute('aria-pressed', String(paused));
    controlIcon.textContent = paused ? '▶' : 'Ⅱ';
    controlLabel.textContent = paused ? 'Play video' : 'Pause video';
  };
  videoControl.addEventListener('click', () => {
    if (heroVideo.paused) heroVideo.play(); else heroVideo.pause();
    syncVideoControl();
  });
  if (reducedMotion) heroVideo.pause();
  syncVideoControl();
}

const sitePages = [
  ['About', 'Learning first. Technology with purpose.', 'about.html'],
  ['Platforms', 'Ideas you can learn with.', 'platforms.html'],
  ['Projects', 'Questions that cross disciplines.', 'projects.html'],
  ['Grants', 'Support that moves ideas forward.', 'grants.html'],
  ['People', 'A community of curious minds.', 'people.html'],
  ['Professional Learning', 'Build confidence. Teach with purpose.', 'professional-learning.html'],
  ['Contact', 'Bring your perspective to the lab.', 'get-involved.html'],
  ['Science Adventures of Luna and Leo', 'Early science learning', 'science-adventures-luna-leo.html'],
  ['My Story Detective', 'AI-powered early literacy', 'my-story-detective.html'],
  ['CreatiCode', 'Creative coding platform', 'creaticode.html'],
  ['Agentic Coding Studio', 'Learner-directed AI and coding', 'agentic-coding-studio.html'],
  ['Science Inquiry Studio', 'Science inquiry and teaching', 'science-inquiry-studio.html'],
  ['PapyrusAI', 'Writing development and AI literacy', 'papyrusai.html'],
  ['Computing + AI for All', 'Computing and AI education', 'computing-ai-for-all.html'],
  ['Converse to Learn', 'Conversational learning', 'converse-to-learn.html'],
  ['Fortifying Liberty’s Legacy', 'History and civic learning', 'fortifying-libertys-legacy.html'],
  ['CELL', 'Language and literacy project', 'cell.html'],
  ['WRITE AI Center', 'Writing research and generative AI', 'write-ai-center.html'],
  ['AI in Higher Education', 'Teaching and learning with AI', 'ai-in-higher-education.html'],
  ['Completed Projects', 'Earlier work from the lab', 'completed-projects.html']
];

const mainNav = document.querySelector('.main-nav');
if (mainNav) {
  const searchButton = document.createElement('button');
  searchButton.className = 'nav-search-toggle';
  searchButton.type = 'button';
  searchButton.setAttribute('aria-label', 'Search this website');
  searchButton.innerHTML = '<span aria-hidden="true">⌕</span>';
  mainNav.append(searchButton);

  const dialog = document.createElement('dialog');
  dialog.className = 'site-search';
  dialog.innerHTML = `<div class="site-search-inner"><div class="site-search-top"><h2>Search the lab</h2><button class="site-search-close" type="button" aria-label="Close search">×</button></div><label class="skip-link" for="site-search-input">Search pages, projects, and people</label><input id="site-search-input" type="search" placeholder="Search pages, projects, and people…" autocomplete="off"><div class="site-search-results" aria-live="polite"></div></div>`;
  document.body.append(dialog);
  const input = dialog.querySelector('input');
  const results = dialog.querySelector('.site-search-results');
  const renderResults = () => {
    const query = input.value.trim().toLowerCase();
    const matches = sitePages.filter((page) => !query || `${page[0]} ${page[1]}`.toLowerCase().includes(query));
    results.innerHTML = matches.length
      ? matches.map(([title, detail, href]) => `<a class="search-result" href="${href}"><strong>${title}</strong><small>${detail}</small></a>`).join('')
      : '<p class="search-empty">No matching pages found.</p>';
  };
  searchButton.addEventListener('click', () => { renderResults(); dialog.showModal(); input.focus(); });
  dialog.querySelector('.site-search-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  input.addEventListener('input', renderResults);
}

if (document.body.dataset.page === 'people') {
  const peopleProjects = {
    'Mark Warschauer': ['Science Adventures of Luna and Leo', 'My Story Detective', 'Science Inquiry Studio', 'Computing + AI for All', 'WRITE AI Center'],
    'Tamara Tate': ['WRITE AI Center', 'PapyrusAI', 'Fortifying Liberty’s Legacy', 'Agentic Coding Studio'],
    'Dana Saito-Stehberger': ['Professional Learning', 'Fortifying Liberty’s Legacy'],
    'Beth Harnick-Shapiro': ['WRITE AI Center', 'AI in Higher Education'],
    'Tina Zhao': ['Science Inquiry Studio'],
    'Kunlei He': ['Converse to Learn'],
    'Julian Levine': ['Converse to Learn'],
    'Jasmine Tran': ['Converse to Learn'],
    'Aria Gastón-Panthaki': ['Converse to Learn'],
    'Ali Keramati': ['Agentic Coding Studio'],
    'Melissa Wright': ['My Story Detective'],
    'Siwon Sung': ['WRITE AI Center']
  };
  document.querySelectorAll('.person-card').forEach((card) => {
    const name = card.querySelector('h3')?.textContent.trim();
    const projects = peopleProjects[name] || ['Lab-wide research'];
    card.dataset.projects = projects.join('|').toLowerCase();
    const copy = card.querySelector('.person-copy');
    if (copy) {
      const tags = document.createElement('ul');
      tags.className = 'person-project-tags';
      tags.setAttribute('aria-label', `${name} project affiliations`);
      tags.innerHTML = projects.map((project) => `<li>${project}</li>`).join('');
      copy.append(tags);
    }
  });
  const peopleContainer = document.querySelector('.section-white > .container');
  if (peopleContainer) {
    const searchBox = document.createElement('div');
    searchBox.className = 'people-search';
    const projectOptions = [...new Set(Object.values(peopleProjects).flat())].sort();
    searchBox.innerHTML = `<div><label for="people-search-input">Search people</label><input id="people-search-input" type="search" placeholder="Search by name or role…" autocomplete="off"></div><div><label for="people-project-filter">Filter by project</label><select id="people-project-filter"><option value="all">All projects</option>${projectOptions.map((project) => `<option value="${project.toLowerCase()}">${project}</option>`).join('')}<option value="lab-wide research">Lab-wide research</option></select></div><p class="filter-summary" aria-live="polite"></p>`;
    peopleContainer.prepend(searchBox);
    const input = searchBox.querySelector('input');
    const select = searchBox.querySelector('select');
    const summary = searchBox.querySelector('.filter-summary');
    const filterPeople = () => {
      const query = input.value.trim().toLowerCase();
      const project = select.value;
      let visibleCount = 0;
      document.querySelectorAll('.person-card').forEach((card) => {
        const matchesText = !query || card.textContent.toLowerCase().includes(query);
        const matchesProject = project === 'all' || card.dataset.projects.includes(project);
        card.hidden = !(matchesText && matchesProject);
        if (!card.hidden) visibleCount += 1;
      });
      document.querySelectorAll('.name-list li').forEach((name) => {
        name.hidden = project !== 'all' || (Boolean(query) && !name.textContent.toLowerCase().includes(query));
      });
      summary.textContent = `${visibleCount} profile${visibleCount === 1 ? '' : 's'} shown`;
    };
    input.addEventListener('input', filterPeople);
    select.addEventListener('change', filterPeople);
    filterPeople();
  }
}

if (document.body.dataset.page === 'grants') {
  const currentGrants = [...document.querySelectorAll('.grant')];
  const previousGrants = [...document.querySelectorAll('.section-sky .info-card')];
  currentGrants.forEach((grant) => {
    grant.dataset.grantEra = 'current';
    const detail = grant.children[1];
    const date = detail?.querySelector('p');
    if (date) {
      date.classList.add('grant-date');
      grant.prepend(date);
    }
    const funder = grant.querySelector('.grant-meta strong')?.textContent.trim() || 'Other';
    grant.dataset.grantFunder = funder;
  });
  previousGrants.forEach((grant) => {
    grant.dataset.grantEra = 'previous';
    const meta = grant.querySelector('p')?.textContent || '';
    grant.dataset.grantFunder = meta.split('·')[0].trim() || 'Other';
  });
  const allGrants = [...currentGrants, ...previousGrants];
  const firstList = document.querySelector('.grant-list');
  if (firstList) {
    const controls = document.createElement('div');
    controls.className = 'grant-controls';
    const funders = [...new Set(allGrants.map((grant) => grant.dataset.grantFunder))].sort();
    controls.innerHTML = `<div><label for="grant-search">Search grants</label><input id="grant-search" type="search" placeholder="Search title, investigator, funder, or award…" autocomplete="off"></div><div><label for="grant-funder">Funder</label><select id="grant-funder"><option value="all">All funders</option>${funders.map((funder) => `<option value="${funder.toLowerCase()}">${funder}</option>`).join('')}</select></div><div><label for="grant-era">Grant status</label><select id="grant-era"><option value="all">Current and previous</option><option value="current">Current and recent</option><option value="previous">Previous</option></select></div><p class="filter-summary" aria-live="polite"></p>`;
    firstList.before(controls);
    const search = controls.querySelector('#grant-search');
    const funder = controls.querySelector('#grant-funder');
    const era = controls.querySelector('#grant-era');
    const summary = controls.querySelector('.filter-summary');
    const filterGrants = () => {
      const query = search.value.trim().toLowerCase();
      let visibleCount = 0;
      allGrants.forEach((grant) => {
        const matchesText = !query || grant.textContent.toLowerCase().includes(query);
        const matchesFunder = funder.value === 'all' || grant.dataset.grantFunder.toLowerCase() === funder.value;
        const matchesEra = era.value === 'all' || grant.dataset.grantEra === era.value;
        grant.hidden = !(matchesText && matchesFunder && matchesEra);
        if (!grant.hidden) visibleCount += 1;
      });
      summary.textContent = `${visibleCount} grant${visibleCount === 1 ? '' : 's'} shown`;
    };
    search.addEventListener('input', filterGrants);
    funder.addEventListener('change', filterGrants);
    era.addEventListener('change', filterGrants);
    filterGrants();
  }
}

if (document.body.dataset.page === 'involved') {
  const stayConnected = Array.from(document.querySelectorAll('main > .section')).find((section) => section.textContent.includes('Stay connected'));
  const pageHero = document.querySelector('.page-hero');
  if (stayConnected && pageHero) {
    stayConnected.classList.remove('section', 'section-ink');
    stayConnected.classList.add('contact-strip');
    pageHero.after(stayConnected);
  }
}

const contactDialog = document.querySelector('#contact-dialog');
const contactForm = document.querySelector('#contact-request-form');
if (contactDialog && contactForm) {
  const topicInput = contactForm.querySelector('#contact-topic');
  const recipientInput = contactForm.querySelector('#contact-recipient');
  const closeContactDialog = () => contactDialog.close();
  document.querySelectorAll('.form-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      topicInput.value = trigger.dataset.contactTopic || 'Digital Learning Lab inquiry';
      recipientInput.value = trigger.dataset.contactRecipient || 'digitallearninglab@uci.edu';
      contactDialog.showModal();
      contactForm.querySelector('input[name="name"]').focus();
    });
  });
  contactForm.querySelector('.contact-dialog-close').addEventListener('click', closeContactDialog);
  contactForm.querySelector('.contact-dialog-cancel').addEventListener('click', closeContactDialog);
  contactDialog.addEventListener('click', (event) => {
    if (event.target === contactDialog) closeContactDialog();
  });
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const subject = data.get('topic') || 'Digital Learning Lab inquiry';
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Organization: ${data.get('organization') || 'Not provided'}`,
      '',
      String(data.get('message') || '')
    ].join('\n');
    const recipient = data.get('recipient') || 'digitallearninglab@uci.edu';
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    closeContactDialog();
  });
}
