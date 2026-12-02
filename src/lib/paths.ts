export function sitePath(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\/+/, '')}`;
}

export function contentHref(href: string) {
  return href.startsWith('/') && !href.startsWith('//') ? sitePath(href) : href;
}
