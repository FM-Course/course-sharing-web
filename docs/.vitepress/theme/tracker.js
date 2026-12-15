const ENDPOINT = '/log/pageview';

function send() {
  if (!navigator.sendBeacon) return;
  const payload = new Blob(
    [JSON.stringify({ path: location.pathname, referrer: document.referrer || '-' })],
    { type: 'application/json' },
  );
  navigator.sendBeacon(ENDPOINT, payload);
}

let installed = false;

export function setupPageviewTracker(router) {
  if (installed) return;
  installed = true;
  if (typeof window === 'undefined') return;

  send();
  router.onAfterRouteChanged = () => send();
}
