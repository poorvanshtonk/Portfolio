export function checkUrl(raw) {
  let url;
  try { url = new URL(/^[a-z]+:\/\//i.test(raw) ? raw : 'https://' + raw); } catch { return null; }
  const h = url.hostname;
  if (!h.includes('.')) return null;
  return [
    [url.protocol !== 'https:', 'no HTTPS'],
    [/^[\d.]+$/.test(h), 'a number instead of a name'],
    [!!url.username, 'text hidden before an @'],
    [/xn--/.test(h), 'look-alike characters'],
    [/\.(xyz|top|tk|zip|click)$/.test(h), 'an often-abused ending'],
    [/login|verify|secure|account|update/.test(h), 'pressure words'],
    [/[a-z][01][a-z-]/.test(h), 'a digit posing as a letter'],
    [h.split('.').length > 3 || h.split('-').length > 2, 'an unusually complex domain'],
  ].filter(([hit]) => hit).map(([, why]) => why);
}
