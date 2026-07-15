document.addEventListener('DOMContentLoaded', async () => {
  await Promise.all([
    injectPartial('site-header', '/partials/site-header.html'),
    injectPartial('site-footer', '/partials/site-footer.html')
  ]);

  highlightActiveNavLink();
});

async function injectPartial(elementId, url) {
  const target = document.getElementById(elementId);
  if (!target) return;

  try {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Failed to load ${url}`);
    target.innerHTML = await response.text();
  } catch (error) {
    console.error(error);
  }
}

function highlightActiveNavLink() {
  const current = normalizePath(window.location.pathname || '/');
  const navLinks = document.querySelectorAll('[data-nav-link]');

  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (!href) return;

    const hrefPath = normalizePath(href);
    const isActive = current === hrefPath;

    if (isActive) {
      link.classList.add('text-blue-700');
      link.classList.remove('text-gray-600');
      link.setAttribute('aria-current', 'page');
    }
  });
}

function normalizePath(input) {
  if (!input) return '/';

  let path = input;
  if (path.startsWith('http')) {
    try {
      path = new URL(path).pathname;
    } catch (error) {
      return '/';
    }
  }

  if (path.endsWith('/index.html')) {
    path = path.slice(0, -'index.html'.length);
  }

  if (path.endsWith('/')) {
    path = path.slice(0, -1);
  }

  if (!path.startsWith('/')) {
    path = `/${path}`;
  }

  return path === '' ? '/' : path;
}
