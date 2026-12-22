(() => {
  'use strict';

  const root = document.documentElement;
  const body = document.body;

  /* Theme --------------------------------------------------------------- */
  const themeToggle = document.getElementById('themeToggle');
  const setTheme = (theme) => {
    root.dataset.theme = theme;
    themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0c1814' : '#f3f1e9');
    try { localStorage.setItem('arc-docs-theme', theme); } catch (e) {}
  };
  themeToggle.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  });
  setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');

  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
  const searchTrigger = document.getElementById('openSearch');
  const shortcutLabel = isMac ? '⌘ K' : 'Ctrl K';
  const shortcutHint = searchTrigger.querySelector('kbd');
  if (shortcutHint) shortcutHint.textContent = shortcutLabel;
  searchTrigger.setAttribute('aria-label', `搜索文档，快捷键 ${shortcutLabel}`);

  /* Mobile navigation --------------------------------------------------- */
  const sidebar = document.getElementById('docsSidebar');
  const menuButton = document.getElementById('menuButton');
  const menuClose = document.getElementById('menuClose');
  const setMenu = (open) => {
    sidebar.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    body.style.overflow = open ? 'hidden' : '';
  };
  menuButton.addEventListener('click', () => setMenu(!sidebar.classList.contains('is-open')));
  menuClose.addEventListener('click', () => setMenu(false));
  sidebar.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1120) setMenu(false);
  });

  /* Document search dialog --------------------------------------------- */
  const dialog = document.getElementById('searchDialog');
  const searchInput = document.getElementById('searchInput');
  const resultsWrap = document.getElementById('searchResults');
  const searchHint = document.getElementById('searchHint');
  const closeSearch = document.getElementById('closeSearch');

  const docs = [...document.querySelectorAll('[data-doc]')].map((item) => {
    const category = item.closest('.index-col')?.querySelector('.col-index')?.textContent.trim() || '';
    return {
      title: item.querySelector('.doc-title')?.textContent.trim() || '',
      desc: item.querySelector('.doc-desc')?.textContent.trim() || '',
      href: item.getAttribute('href') || '#',
      category: category.split('/').pop().trim(),
      haystack: [
        item.querySelector('.doc-title')?.textContent,
        item.querySelector('.doc-desc')?.textContent,
        category,
      ].join(' ').toLowerCase(),
    };
  });

  let selected = 0;
  let visibleDocs = docs;

  const renderResults = () => {
    const query = searchInput.value.trim().toLowerCase();
    visibleDocs = query ? docs.filter((doc) => doc.haystack.includes(query)) : docs;
    selected = Math.min(selected, Math.max(visibleDocs.length - 1, 0));
    resultsWrap.replaceChildren();
    searchHint.textContent = query
      ? `${visibleDocs.length} 个结果 · “${searchInput.value.trim()}”`
      : '所有文档';

    if (!visibleDocs.length) {
      const empty = document.createElement('p');
      empty.className = 'search-empty';
      empty.textContent = '没有找到匹配的文档。试试 AFS、CLI、Blocklet 或 Agent。';
      resultsWrap.append(empty);
      return;
    }

    visibleDocs.forEach((doc, index) => {
      const a = document.createElement('a');
      a.className = 'search-result' + (index === selected ? ' is-selected' : '');
      a.href = doc.href;

      const copy = document.createElement('span');
      copy.className = 'search-result-copy';
      const title = document.createElement('span');
      title.className = 'search-result-title';
      title.textContent = doc.title;
      const desc = document.createElement('span');
      desc.className = 'search-result-desc';
      desc.textContent = doc.desc;
      copy.append(title, desc);

      const cat = document.createElement('span');
      cat.className = 'search-result-cat';
      cat.textContent = doc.category;

      a.append(copy, cat);
      a.addEventListener('mouseenter', () => {
        selected = index;
        [...resultsWrap.children].forEach((el, i) => el.classList.toggle('is-selected', i === index));
      });
      resultsWrap.append(a);
    });
  };

  const openSearch = () => {
    if (dialog.open) return;
    if (sidebar.classList.contains('is-open')) setMenu(false);
    body.style.overflow = 'hidden';
    dialog.showModal();
    searchInput.focus();
    renderResults();
  };

  const closeDialog = () => {
    if (dialog.open) dialog.close();
  };

  searchTrigger.addEventListener('click', openSearch);
  closeSearch.addEventListener('click', closeDialog);
  searchInput.addEventListener('input', () => { selected = 0; renderResults(); });
  dialog.addEventListener('close', () => {
    if (!sidebar.classList.contains('is-open')) body.style.overflow = '';
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeDialog();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeDialog();
      return;
    }
    if (!visibleDocs.length) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      selected = (selected + (event.key === 'ArrowDown' ? 1 : -1) + visibleDocs.length) % visibleDocs.length;
      [...resultsWrap.children].forEach((el, i) => el.classList.toggle('is-selected', i === selected));
      resultsWrap.children[selected]?.scrollIntoView({ block: 'nearest' });
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      resultsWrap.children[selected]?.click();
    }
  });

  window.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (dialog.open) closeDialog(); else openSearch();
    }
    if (event.key === 'Escape' && sidebar.classList.contains('is-open')) {
      setMenu(false);
      menuButton.focus();
    }
  });

  /* Small detail: keep the search shortcut hint legible on touch devices. */
  if (window.matchMedia('(max-width: 760px)').matches) {
    shortcutHint?.setAttribute('aria-hidden', 'true');
  }
})();
