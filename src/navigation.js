export function cleanPathname(pathname) {
  const cleanedPathname = pathname.replace(/\.html?$/i, '').replace(/\/+$/, '');
  const normalizedPathname = cleanedPathname === '/index' || !cleanedPathname ? '/' : cleanedPathname;
  const segments = normalizedPathname.split('/').filter(Boolean);
  return segments.length === 1 && segments[0].startsWith('page-')
    ? `/${segments[0].slice('page-'.length)}`
    : normalizedPathname;
}

export function navigateTo(destination) {
  const url = new URL(destination, window.location.href);
  if (url.origin !== window.location.origin) {
    window.location.assign(url.href);
    return;
  }

  const href = `${cleanPathname(url.pathname)}${url.search}${url.hash}`;
  const currentHref = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (href === currentHref) return;

  window.history.pushState(null, '', href);
  if (!url.hash) window.scrollTo(0, 0);
  window.dispatchEvent(new PopStateEvent('popstate'));
}
